# DengueShield: An AI-Enabled Integrated Platform for Dengue Risk Prediction, Citizen Reporting, and Field-Level Response

**S. R. Shanmathi, V. Sasmitha, and S. Kishore**  
*Department of Computer Science and Engineering, DengueShield Research Group*  
Email: `{shanmathi.sr, sasmitha.v, kishore.s}@dengueshield.org`

---

## ABSTRACT

Dengue surveillance requires timely identification of disease patterns and effective coordination between data collection, risk assessment, and field response. This paper presents DengueShield, an artificial intelligence-enabled platform that brings together citizen reporting, dengue risk prediction, geographical visualization, and field response management in a single system. The prediction component was evaluated using monthly dengue case and environmental data from 25 districts in Sri Lanka covering the period from 2019 to 2021. The study used previous-month dengue cases, temperature, precipitation, humidity, elevation, district, and month as predictive features. A time-aware evaluation approach was followed by using 2019 data to predict 2020 and data from 2019 and 2020 to predict 2021. A previous-month case count baseline and a Random Forest regression model were evaluated using Mean Absolute Error (MAE), Root Mean Squared Error (RMSE), and coefficient of determination ($R^2$). For 2020, the previous-month baseline produced a Mean Absolute Error of 84.49 and a Root Mean Squared Error of 216.33, compared with 100.02 and 236.21, respectively, for Random Forest. For 2021, Random Forest achieved a Mean Absolute Error of 52.58, a Root Mean Squared Error of 130.08, and a coefficient of determination of 0.788, compared with a Mean Absolute Error of 52.77, a Root Mean Squared Error of 139.20, and a coefficient of determination of 0.757 for the previous-month baseline. The results suggest that recent dengue case history provides an important predictive signal, while the contribution of environmental and categorical features varies across years. In addition to prediction, DengueShield connects the analysis with citizen reporting and field response functions, providing an integrated workflow for dengue surveillance and response.

**Keywords**—Dengue, Machine Learning, Dengue Prediction, Disease Surveillance, Environmental Data, Citizen Reporting, Public Health

---

## I. INTRODUCTION

Dengue is a mosquito-borne disease that continues to require regular monitoring and timely action. Managing dengue effectively involves more than just recording the number of reported cases. It also requires understanding where cases are increasing, collecting information from the public, identifying possible mosquito breeding areas, and supporting the field teams responsible for inspections and control measures. When these activities are handled through different systems, it can become difficult to connect the information and use it together for decision-making.

The increasing availability of historical dengue and environmental data has created an opportunity to use machine learning to study dengue patterns. Previous dengue cases, temperature, precipitation, humidity, elevation, district, and seasonal information can provide useful signals for estimating future case counts. At the same time, dengue cases do not always follow the same pattern every year or in every location. Changes in environmental conditions and sudden increases or decreases in cases can make prediction difficult. Therefore, it is important to compare machine learning models with a simple baseline and test them using data from later time periods rather than relying only on a random data split.

Another important part of dengue management is the information collected directly from the community. People may notice stagnant water, possible mosquito breeding locations, or other conditions that could require attention before they are identified through routine field activities. If such information can be reported along with location details, it can help health officers and field employees understand where attention may be needed. Maps and dashboards can further help them view these reports and manage their field activities. This creates a need for a system that can connect prediction and community reporting with the actual response process.

Based on these requirements, we developed DengueShield, an artificial intelligence-enabled platform that brings together dengue prediction, citizen reporting, geographical visualization, and field-level response management. The platform provides different functions for citizens, administrators, managers, health officers, and field employees. Instead of treating prediction and reporting as completely separate activities, DengueShield combines them within the same platform so that the collected information can be monitored and used by the appropriate personnel.

To evaluate the prediction component, we used monthly dengue case and environmental data from 25 districts in Sri Lanka covering the years 2019 to 2021. The features used in the experiment were previous-month dengue cases, temperature, precipitation, humidity, elevation, district, and month. The data was evaluated chronologically, using earlier years for training and later years for testing. A previous-month case count was used as a simple baseline and was compared with a Random Forest regression model. The models were evaluated using Mean Absolute Error (MAE), Root Mean Squared Error (RMSE), and coefficient of determination ($R^2$).

The main contributions of this work are:
1. DengueShield brings citizen reporting, dengue prediction, geographical visualization, artificial intelligence-based functions, and field-level response management together in one platform.
2. The study evaluates dengue case prediction using historical dengue cases and environmental information while maintaining the chronological order of the data.
3. The prediction model is compared with a simple previous-month case count baseline using standard regression metrics.
4. The results are examined across different years to understand how much recent dengue case history and the additional environmental features contribute to prediction, and to identify the difficulties involved in predicting changes in dengue case counts.

---

## II. RELATED WORK

### A. Machine Learning for Dengue Prediction
In recent years, machine learning has been used in different ways to study and predict dengue. Hoyos et al. reviewed 64 studies related to machine learning and dengue modelling. They grouped the studies into three main areas: diagnostic modelling, epidemic modelling, and intervention modelling. Their review shows that computational methods are becoming more common in dengue-related prediction and decision support [1]. Fang et al. also reviewed 23 machine learning studies and found that weather conditions were commonly considered when predicting dengue. Temperature, rainfall, and relative humidity were some of the most frequently used factors [2].

Dengue researchers have also started using information from different real-world sources for surveillance and prediction. Sylvestre et al. reviewed 119 studies and found that machine learning methods were used in many of them. Their review showed that rainfall, temperature, and humidity were among the factors most often used to study dengue-related outcomes [3].

### B. Environmental and Temporal Factors
Weather and environmental conditions are important when studying dengue because they are commonly included in dengue prediction models. Leung et al. reviewed 99 dengue outbreak prediction models from 64 studies and found that climate-related variables were included in all of the models they reviewed. Temperature, humidity, and rainfall were among the most commonly used variables. They also found that researchers used different methods to validate their models and report their results, which can make it difficult to compare the findings of different studies directly [4].

Environmental information is not the only useful source for dengue prediction. Information about previous dengue cases can also provide an important indication of what may happen in the following months. Fang et al. reported that historical dengue data were used as input variables in 60.9 percent of the machine learning studies included in their review [2]. This supports the idea of using recent dengue case counts together with environmental information when building prediction models.

### C. Dengue Surveillance and Early Warning Systems
Machine learning has also been explored for dengue surveillance and early warning systems. A systematic review of dengue early warning systems found that weather-related indicators, particularly temperature and rainfall, were commonly included in these systems [5]. The review also showed that dengue early warning approaches can make use of epidemiological, environmental, and other types of information.

Taken together, these studies show that both previous dengue cases and environmental conditions can provide useful information for dengue prediction. However, the existing studies do not all use the same datasets, locations, prediction targets, validation methods, or evaluation measures. Because of this, it is not always possible to directly compare the results from one study with another. This makes it important to clearly explain what is being predicted and how the prediction model is evaluated.

### D. Research Gap
A considerable amount of research has already been carried out on dengue prediction using machine learning, environmental conditions, and historical case information. However, prediction is often studied separately from the activities that take place during dengue surveillance and response. In a practical setting, information also needs to be collected from communities, locations need to be monitored, and field teams need to respond to reported problems. Sylvestre et al. highlighted the importance of using different data sources and approaches to support dengue surveillance and management [3].

DengueShield was developed with this practical need in mind. Instead of focusing only on prediction, the platform brings together dengue prediction, citizen reporting, geographical visualization, artificial intelligence-enabled functions, and field-level response management. The prediction component is also compared with a simple previous-month case count baseline and the implemented machine learning regression model. A time-aware evaluation strategy is used so that earlier data are used for training and later data are used for testing. This allows the study to examine the value of recent dengue case history and the additional environmental and categorical information used by the model.

---

## III. METHODOLOGY

### A. System Overview
DengueShield was developed as an integrated platform that brings together dengue risk prediction, citizen reporting, geographical visualization, artificial intelligence-enabled functions, and field-level response management. The system is organized into different modules so that it can support the needs of citizens, administrators, managers, health officers, and field employees.

The platform includes a web-based frontend, backend microservices, a relational database, and an artificial intelligence component. The frontend provides different interfaces based on the user's role. The backend services are responsible for functions such as authentication, user management, citizen complaints, dashboard information, and artificial intelligence-related operations. A gateway service acts as a common entry point for requests from the frontend and forwards them to the appropriate backend service.

Geographical information is also an important part of the platform. Map-based components are used to display locations associated with citizen reports. Citizens can submit complaints related to possible mosquito breeding locations and other dengue-related conditions. These reports can then be viewed and handled by the personnel responsible for monitoring and field activities.

### B. Dengue Prediction Methodology
The prediction component of DengueShield is used to estimate monthly dengue case counts using historical dengue and environmental information. For the experiment, we used monthly data from 25 districts in Sri Lanka covering the years 2019 to 2021.

The features used in the prediction were previous-month dengue cases, average temperature, average precipitation, average humidity, elevation, district, and month. The dengue case count for the current month was used as the prediction target.

Before training the models, the data was arranged according to district and time so that the original order of the observations was maintained. The previous-month case count was then calculated separately for each district. Since the first observation of each district does not have a previous-month value, these observations were excluded from the prediction experiment.

Missing environmental values were filled using median values calculated from the training data. District and month were treated as categorical variables and converted into numerical features using one-hot encoding. The same preprocessing steps were then applied to the corresponding test data.

### C. Time-Aware Data Splitting
Instead of randomly dividing the dataset into training and testing sets, a time-aware approach was used. This was done to maintain the chronological order of the data and avoid using information from a later period to predict an earlier period.

For the first evaluation, data from 2019 was used for training and data from 2020 was used for testing. After preprocessing and removing observations without previous-month case values, the training set contained 275 observations and the test set contained 300 observations.

For the second evaluation, data from 2019 and 2020 was used for training, while data from 2021 was used for testing. This resulted in 575 training observations and 300 test observations. This setup allowed the models to be tested on later years that were not included in their training data.

### D. Prediction Models
Two main approaches were evaluated for the prediction experiment.

The first was a previous-month case count baseline. In this approach, the dengue case count from the previous month was directly used as the predicted value for the current month. This provides a simple reference point for checking whether the machine learning model offers additional predictive value.

The second approach was a Random Forest regression model with 300 estimators and a fixed random state of 42. The model uses multiple decision trees and combines their predictions to estimate the dengue case count.

Both approaches were trained using the respective training period and evaluated using the following test period.

### E. Evaluation Metrics
The prediction approaches were evaluated using Mean Absolute Error (MAE), Root Mean Squared Error (RMSE), and coefficient of determination ($R^2$).

Mean Absolute Error shows the average difference between the predicted and actual dengue case counts, without considering the direction of the error. Root Mean Squared Error gives more importance to larger errors, making it useful for identifying cases where the prediction differs considerably from the actual value. The coefficient of determination ($R^2$) indicates how much of the variation in the dengue case counts is explained by the prediction model.

The same metrics were used for the baseline and the machine learning model. This allowed the different approaches to be compared under identical experimental conditions.

### F. Integrated Platform Workflow
The overall DengueShield workflow connects information collection, prediction, visualization, and field response. Citizens can submit reports about suspected mosquito breeding conditions and other dengue-related observations. These reports are stored in the system and can be accessed by authorized personnel for monitoring and response.

The prediction component uses historical dengue and environmental information to estimate dengue case patterns. The resulting information can be presented through geographical views and dashboards to help users monitor areas of concern.

Health officers and field employees can use the platform to view assigned information, inspect reported locations, keep track of field activities, and support the resolution of reported issues. Managers and administrators have access to higher-level monitoring and management functions.

By bringing these activities together, DengueShield provides a common workflow that connects information reported by citizens with the analytical and field-level activities carried out by the responsible personnel.

---

## IV. EXPERIMENTAL SETUP

### A. Dataset
The prediction experiment was carried out using monthly dengue case and environmental data from 25 districts in Sri Lanka, covering the years 2019 to 2021. The dataset contains 900 observations and 11 variables, including information related to dengue cases, geographical characteristics, and environmental conditions.

For our experiment, we used district, month, elevation, average temperature, average precipitation, average humidity, and previous-month dengue cases as the input features. The dengue case count for the corresponding month was used as the prediction target.

### B. Data Preprocessing
Before training the models, the data was arranged by district and in chronological order. This was important because the previous-month dengue case value had to be calculated based on the actual sequence of observations. For each district, the dengue case count from the preceding month was used as the historical case feature.

The first observation for each district did not have a previous-month case value. As a result, 25 observations, representing the initial observations of the 25 districts, were removed from the prediction experiment.

Some environmental values were missing in the dataset. These missing values were filled using median values calculated from the training data. The median values used for temperature, precipitation, and humidity were 27.1045, 3.8304, and 81.1071, respectively.

District and month were treated as categorical variables. They were converted into numerical features using one-hot encoding so that they could be used by the machine learning model.

### C. Training and Testing Configuration
The models were evaluated using a chronological training and testing approach rather than randomly splitting the data. This allowed the models to learn from earlier years and then be tested on a later year.

In the first experiment, data from 2019 was used for training and data from 2020 was used for testing. After preprocessing, there were 275 observations in the training set and 300 observations in the test set.

In the second experiment, data from 2019 and 2020 was combined for training, while data from 2021 was used for testing. This resulted in 575 training observations and 300 test observations.

This setup ensures that data from a later period is not used to train a model that is being tested on an earlier period.

### D. Model Configuration
Two prediction approaches were considered in the experiment.

The first was a previous-month case count baseline. In this approach, the dengue case count from the preceding month was directly used as the prediction for the current month. This provided a simple reference point for comparing the machine learning model.

The second approach was a Random Forest regression model with 300 estimators and a random state of 42.

The same input features and time-based evaluation approach were used when comparing the prediction methods.

### E. Evaluation Metrics
The models were evaluated using three commonly used regression metrics: Mean Absolute Error (MAE), Root Mean Squared Error (RMSE), and coefficient of determination ($R^2$).

Mean Absolute Error represents the average difference between the predicted and actual dengue case counts. Root Mean Squared Error gives more weight to larger prediction errors, which helps identify cases where the predicted value differs considerably from the actual value. The coefficient of determination ($R^2$) shows how much of the variation in the observed dengue case counts is explained by the model.

The same evaluation metrics were applied to both approaches. This allowed the machine learning model to be compared directly with the previous-month baseline under identical conditions.

### F. Experimental Environment
The prediction experiment was carried out using a Python-based machine learning workflow. The same workflow was used for data preprocessing, feature transformation, model training, generating predictions, and calculating the evaluation metrics.

Throughout the experiment, the chronological order of the dengue observations was maintained. The models were trained using earlier time periods and evaluated on later periods that were not included in their respective training data. This provided a consistent way to examine how the prediction approaches performed on subsequent years.

---

## V. RESULTS AND ANALYSIS

### A. Prediction Results
The prediction approaches were tested on two different time periods, with 2020 and 2021 used as the test years. The previous-month case count was used as the baseline so that the performance of the machine learning model could be compared with a simple historical approach.

For the 2020 test period, the previous-month baseline achieved a Mean Absolute Error (MAE) of 84.49 and a Root Mean Squared Error (RMSE) of 216.33. The Random Forest model recorded a Mean Absolute Error of 100.02 and a Root Mean Squared Error of 236.21.

For the 2021 test period, the results were slightly different. Random Forest achieved a Mean Absolute Error of 52.58, a Root Mean Squared Error of 130.08, and a coefficient of determination ($R^2$) of 0.788. The previous-month baseline achieved a Mean Absolute Error of 52.77, a Root Mean Squared Error of 139.20, and a coefficient of determination ($R^2$) of 0.757.

The verified experimental results are presented in Table I. Furthermore, a side-by-side visual comparison of the MAE and RMSE performance across test periods is provided in Fig. 1 and Fig. 2, respectively.

#### TABLE I: PREDICTION PERFORMANCE ON THE TEST PERIODS

| Test Year | Model | MAE | RMSE | $R^2$ |
| :---: | :--- | :---: | :---: | :---: |
| **2020** | Previous-Month Baseline | 84.49 | 216.33 | —* |
| **2020** | Random Forest | 100.02 | 236.21 | —* |
| **2021** | Previous-Month Baseline | 52.77 | 139.20 | 0.757 |
| **2021** | Random Forest | 52.58 | 130.08 | 0.788 |

*\* Note: The 2020 $R^2$ numerical values were not available in the recorded output.*

![Fig. 1. MAE comparison across the 2020 and 2021 test periods.](paper_assets/mae_comparison.png)  
*Fig. 1. MAE comparison across the 2020 and 2021 test periods.*

![Fig. 2. RMSE comparison across the 2020 and 2021 test periods.](paper_assets/rmse_comparison.png)  
*Fig. 2. RMSE comparison across the 2020 and 2021 test periods.*

### B. Analysis of the Results
The results suggest that the number of dengue cases in the previous month is an important source of information for predicting the current month's cases. This can be seen particularly in the 2021 results, where Random Forest and the previous-month baseline produced very similar Mean Absolute Error values.

In 2021, Random Forest achieved a Mean Absolute Error of 52.58, compared with 52.77 for the baseline. It also had a lower Root Mean Squared Error, with a value of 130.08 compared with 139.20 for the baseline. The coefficient of determination ($R^2$) was also higher for Random Forest, increasing from 0.757 for the baseline to 0.788.

The results for 2020 were different. In this case, the simple previous-month baseline performed better than Random Forest. The baseline had a Mean Absolute Error of 84.49, while Random Forest had a value of 100.02. Similarly, the Root Mean Squared Error was 216.33 for the baseline and 236.21 for Random Forest.

The difference between the two years shows that the performance of the prediction approaches was not the same across different periods. Random Forest did not consistently outperform the simple baseline. Instead, the results suggest that recent dengue case history already provides useful predictive information, while the additional environmental and categorical features may contribute differently depending on the test period.

### C. Error Analysis
The difference between the Mean Absolute Error and Root Mean Squared Error also gives some indication of the presence of larger prediction errors. Since Root Mean Squared Error gives greater weight to larger errors, a relatively higher RMSE suggests that some predictions may have differed considerably from the actual dengue case counts.

The errors were higher during the 2020 evaluation than during the 2021 evaluation for both the baseline and Random Forest. This suggests that the models had more difficulty predicting the dengue case counts during the 2020 test period. The change in performance between the two years also shows why evaluating a prediction model on more than one time period is useful.

Overall, the results show that historical dengue case information plays an important role in this prediction task. Random Forest performed slightly better than the previous-month baseline in the 2021 evaluation, while the baseline performed better in 2020. These results show that a more complex machine learning model does not necessarily perform better in every period. They also highlight the importance of using simple baseline methods and time-based evaluation when assessing dengue prediction models.

---

## VI. DISCUSSION

The results of the experiment show that recent dengue case information can be useful when predicting the number of cases in the following month. The previous-month baseline performed reasonably well in both test periods, which suggests that recent disease activity itself contains useful information for the prediction task.

The Random Forest results were not the same for both years. In 2020, the previous-month baseline had lower Mean Absolute Error and Root Mean Squared Error than Random Forest. In 2021, the situation was slightly different, with Random Forest producing lower values for both metrics and a higher coefficient of determination than the baseline. This difference between the two years suggests that the additional environmental and categorical information used by the machine learning model does not contribute in the same way during every test period.

These results also show why using a simple baseline is important when evaluating a machine learning model. By comparing Random Forest with the previous-month case count, we can see whether the additional model complexity actually provides an improvement over using recent case history alone. In this experiment, the more complex model did not perform better in every test period.

The prediction experiment combines previous-month dengue cases with environmental and categorical information. Since the data was divided according to time, the models were trained on earlier periods and tested on later periods. This gives a more practical evaluation than randomly splitting the observations. However, the experiment uses environmental information from the same month for which the dengue cases are being predicted. Therefore, these results should be understood as a monthly prediction setting where the required environmental information is already available, rather than as a prediction made well in advance of the month.

The prediction model is only one part of DengueShield. The platform also connects the prediction component with citizen reporting and field-level activities. Citizens can submit location-based reports about suspected mosquito breeding conditions, while maps and role-based dashboards help authorized users monitor these reports. Health officers and field employees can then use the available information while carrying out inspections and responding to reported issues.

This integration gives DengueShield a broader purpose than a standalone prediction model. The machine learning component can be evaluated using numerical performance measures, while the other parts of the platform provide a workflow for collecting, viewing, and responding to dengue-related information.

At the same time, the current results should be interpreted within the limits of the experiment. The study uses data from 25 districts in Sri Lanka covering the period from 2019 to 2021. Therefore, the results cannot be assumed to apply directly to other regions or time periods. Testing the models with data from additional regions, longer time periods, and independent datasets would be needed to understand how well the approach generalizes.

Overall, the experiment shows that historical dengue case information is useful for monthly dengue prediction and that environmental and categorical information can provide additional information, although its contribution varies across test periods. The results also show the value of comparing machine learning models with a simple baseline and evaluating them using time-based testing. At the platform level, DengueShield connects this prediction work with citizen reporting, geographical visualization, and field-level response activities, providing a common workflow for dengue surveillance and response.

---

## VII. LIMITATIONS

There are some limitations to the current study that need to be considered when looking at the results:

1. **Regional and Temporal Scope:** First, the prediction experiment was carried out using dengue and environmental data from 25 districts in Sri Lanka between 2019 and 2021. Because the experiment is based on this particular region and time period, the results may not apply directly to other countries, regions, or years. Using additional datasets from different locations and longer time periods would help in understanding how well the models work in other settings.

2. **Predictive Feature Constraints:** Second, the dataset used in the experiment contains a limited number of predictive features. The models use previous-month dengue cases, temperature, precipitation, humidity, elevation, district, and month. Other factors that could affect dengue transmission, such as population characteristics, mosquito density, land use, public health activities, and socioeconomic conditions, are not included in the current experiment. Including some of these factors in future studies could provide a more complete view of dengue patterns.

3. **Same-Month Environmental Feature Window:** Another limitation is that the prediction experiment uses environmental information from the same month as the dengue cases being predicted. This means that the current setup represents a monthly prediction scenario where the required environmental information is already available. It should therefore not be considered a system that can forecast dengue outbreaks far in advance.

4. **Limited Test Periods:** The evaluation also covers only two chronological test periods, using 2020 and 2021 as the test years. Although this provides a time-based evaluation, testing the models over more years and across additional time periods would provide a better understanding of how stable their performance is.

5. **Inconsistent Machine Learning Superiority:** The results also show that the machine learning models do not consistently outperform the previous-month baseline. Random Forest performed slightly better than the baseline in 2021, but the baseline performed better in 2020. This shows that model performance can change depending on the test period. Further experiments would be needed to understand when the additional environmental and categorical features provide more useful information.

6. **Platform Evaluation Scope:** Finally, the current evaluation mainly focuses on the prediction component of DengueShield. The other platform features, such as citizen reporting, geographical visualization, and field operations, have not yet been evaluated through a separate user study or controlled real-world deployment. Future work can therefore include usability testing, field-level evaluation, larger and more diverse datasets, additional predictive features, and longer-term temporal validation.

---

## VIII. CONCLUSION

This paper presented DengueShield, an artificial intelligence-enabled platform developed to bring together dengue risk prediction, citizen reporting, geographical visualization, and field-level response management. The platform connects information reported by citizens with the analytical and operational functions used by authorized personnel.

The prediction component was tested using monthly dengue case and environmental data from 25 districts in Sri Lanka covering the period from 2019 to 2021. A simple previous-month case count was used as a baseline and compared with a Random Forest regression model using a time-aware evaluation approach. The results showed that recent dengue case information provides useful information for predicting monthly case counts. Random Forest performed slightly better than the previous-month baseline in the 2021 evaluation, while the baseline performed better in the 2020 evaluation.

The results also show that the performance of a prediction model can change across different time periods. This highlights the importance of comparing machine learning models with simple historical baselines instead of assuming that a more complex model will always perform better. The experiment also suggests that environmental and categorical information can provide additional information for monthly dengue prediction, although more evaluation is needed to determine how well these findings apply to other regions and time periods.

DengueShield goes beyond the prediction component by connecting the analysis with citizen reporting, geographical visualization, and field-level activities. This provides a common workflow for collecting dengue-related information, monitoring reported locations, and supporting field response.

As future work, the prediction experiment can be extended using larger and more diverse datasets, additional predictive variables, and longer evaluation periods. More extensive temporal validation can also be carried out to better understand model performance. In addition, usability studies and real-world field testing can be conducted to evaluate how effectively the complete DengueShield platform supports dengue surveillance and response.

---

## REFERENCES

[1] W. Hoyos, J. Aguilar, and M. Toro, "Dengue models based on machine learning techniques: A systematic literature review," *Artificial Intelligence in Medicine*, vol. 119, p. 102157, 2021, doi: 10.1016/j.artmed.2021.102157.

[2] L. Fang, W. Hu, and G. Pan, "Meteorological factors cannot be ignored in machine learning-based methods for predicting dengue, a systematic review," *International Journal of Biometeorology*, vol. 68, no. 3, pp. 401–410, 2024, doi: 10.1007/s00484-023-02605-1.

[3] E. Sylvestre, C. Joachim, E. Cécilia-Joseph, G. Bouzillé, B. Campillo-Gimenez, M. Cuggia, A. Cabié, et al., "Data-driven methods for dengue prediction and surveillance using real-world and Big Data: A systematic review," *PLoS Neglected Tropical Diseases*, vol. 16, no. 1, p. e0010056, 2022, doi: 10.1371/journal.pntd.0010056.

[4] X. Y. Leung, R. M. Islam, M. Adhami, D. Ilic, L. McDonald, S. Palawaththa, B. Diug, S. U. Munshi, and M. N. Karim, "A systematic review of dengue outbreak prediction models: Current scenario and future directions," *PLoS Neglected Tropical Diseases*, vol. 17, no. 2, p. e0010631, 2023, doi: 10.1371/journal.pntd.0010631.

[5] M. Baharom, N. Ahmad, R. Hod, and M. R. Abdul Manaf, "Dengue early warning system as outbreak prediction tool: A systematic review," *Risk Management and Healthcare Policy*, vol. 15, pp. 871–886, 2022, doi: 10.2147/RMHP.S361106.
