// One diagnostic and two five-question checkpoints per pillar.
// Each line contains the prompt, correct answer, then two distractors.
const syllabus = `
#Industry 4.0 foundations|Industrial revolutions|Digital transformation
Which device measures a physical variable?|Sensor|Actuator|Database
A steam-powered mill illustrates which industrial era?|First|Second|Fourth
Which development enabled electrified mass production?|Assembly lines with electric drives|Cloud computing|Steam-only workshops
Which era introduced widespread programmable automation?|Third|First|Second
What connects physical processes to computation and feedback?|Cyber-physical systems|Printed work orders|Annual stock counts
Which example best illustrates Industry 4.0?|Live machine data changes a production plan|A motor replaces a hand crank|A paper form replaces a verbal order
Scanning a paper inspection sheet is an example of what?|Digitization|Process simulation|Demand planning
What illustrates digitalization of a workflow?|Routing defects automatically to rework|Photocopying a form|Archiving an unchanged paper log
Which change is a business transformation?|Selling guaranteed uptime using connected assets|Replacing one monitor|Converting one drawing to PDF
What enables reliable cross-line comparisons?|Consistent units and asset identifiers|Different codes for each identical fault|Removing timestamps
How should a plant judge a downtime pilot?|Compare downtime per scheduled hour before and after|Count dashboard colors|Count files uploaded
#Smart factory layout|Layout types and production cells|Line balancing and optimization
What is a facility layout?|Physical arrangement of work areas|A supplier contract|A pricing policy
Which layout groups similar machines together?|Process|Product|Fixed position
Which layout suits a high-volume stable assembly sequence?|Product|Fixed position|Functional job shop
Which layout suits a ship that must remain in place?|Fixed position|Product line|Retail grid
What defines a manufacturing cell?|Equipment arranged around a part family|All identical drills in one shop|Random work assignment
Which information helps identify part families?|Similar operation sequences|Supplier postcode alone|Sales tax rate
What limits the output of a serial line?|The bottleneck station|The shortest operation|The number of product labels
A line has 420 minutes for 210 units. What is takt time?|2 minutes|0.5 minutes|4 minutes
Total work is 15 minutes per unit and cycle time is 4 minutes. Minimum theoretical stations?|4|3|5
Which constraint keeps drilling before tapping?|Task precedence|Carrying cost|Transport tariff
Which metric captures handling effort between stations?|Sum of flow times distance|Unit selling price|Number of vendors
#Facility location analytics|Single-site decisions|Multi-site networks
What is a facility location decision?|Where to place a plant|How to tune a sensor|When to invoice
Which cost varies directly with shipment distance under a per-km tariff?|Transport cost|Annual license fee|Fixed rent
What does a demand weight represent in a location model?|Relative volume served|Site elevation|Warehouse age
Which point minimizes weighted absolute distance on a line?|Weighted median|Largest coordinate|Unweighted mean in every case
What is Manhattan distance from (1,2) to (4,6)?|7|5|12
Which distance models unrestricted straight-line travel?|Euclidean|Rectilinear|Road travel time
Which decision accompanies opening multiple depots?|Assigning customers to depots|Setting sensor resolution|Naming product colors
Which constraint prevents dispatch above a depot limit?|Capacity|Depreciation|Demand variance
What does a fixed opening cost depend on?|Whether a site opens|Every kilometre travelled|Only the last delivery
Which objective suits a network targeting the worst response distance?|Minimize the maximum distance|Minimize the shortest trip|Maximize average distance
What should be tested when regional demand may shift?|Sensitivity to new demand weights|Font size on the map|Building paint cost only
#Digital sourcing|Supplier selection and risk|Product and association analytics
What is sourcing?|Selecting supply arrangements|Calibrating instruments|Scheduling machine motion
What belongs in total landed cost?|Purchase price plus freight and duties|Purchase price alone|Sales revenue
What indicates unreliable delivery?|High variation in lead time|Stable unit price|High order frequency alone
Which factor favors a second source?|High disruption impact|Low supplier risk and high switching cost|No qualified alternatives
Which items are strategic in a risk-impact matrix?|High impact and high risk|Low impact and low risk|Low impact and high risk
Which metric measures accepted incoming units as a fraction of receipts?|Acceptance rate|Purchase frequency|Inventory turnover
Which data is useful for finding products often bought together?|Transaction baskets|Machine voltages|Truck fuel levels
Which algorithm finds frequent itemsets?|Apriori|Exponential smoothing|Line balancing
20 of 100 orders include A and B. What is their joint support?|20%|50%|80%
40 orders include A and 30 of those include B. Confidence of A to B?|75%|30%|40%
What does lift above one indicate?|Co-occurrence above independence|Proven causation|Zero joint sales
#Inventory optimization|Order sizes and uncertain demand|Dynamic inventory planning
What is inventory holding cost?|Cost of carrying stock over time|Revenue from sales|A one-time tooling fee
Which costs does basic EOQ balance?|Ordering and holding|Marketing and rent|Freight and sales tax
If annual demand quadruples, how does basic EOQ change?|Doubles|Quadruples|Halves
What does the standard EOQ model assume?|Known steady demand|Unknown seasonal demand|No replenishment
Which problem fits a one-day perishable order?|Newsvendor|Vehicle routing|Line balancing
What increases the newsvendor critical ratio if overage cost is fixed?|Higher underage cost|Lower underage cost|Higher salvage loss
What is a state in a simple inventory model?|Stock at the start of a period|Supplier logo|Product description
Which is a replenishment action?|Choose an order quantity|Observe past demand|Calculate last year's revenue
What is ending stock from 20 initial, 12 received and 18 issued?|14|26|50
What does a Bellman recurrence combine?|Immediate cost and future value|Past sales and logo design|Only current price
Where does backward induction start?|Terminal condition|An arbitrary middle period|First supplier quote
#Stochastic decision systems|Inventory under uncertainty|Policies and value iteration
What makes demand stochastic?|Several outcomes have probabilities|Demand never changes|Demand is always zero
What does safety stock buffer?|Demand or lead-time uncertainty|Machine name changes|Supplier invoice numbers
Demand is 10 or 30 with equal chances. Expected demand?|20|10|40
How do transition probabilities from a state-action pair sum?|1|0|Number of states
Which measure estimates the fraction of demand filled from stock?|Unit fill rate|Setup time|Unit purchase cost
What should a simulation sample to reflect uncertain demand?|A fitted demand distribution|Only the maximum|One fixed average
What does a policy map states to?|Actions|Serial numbers|Sensor types
What does value iteration repeatedly update?|State values|Machine locations|Order identifiers
What follows evaluation in policy iteration?|Policy improvement|Deleting all states|Ignoring future costs
What does a smaller discount factor emphasize?|Near-term outcomes|Distant outcomes|Only terminal stock
How should a learned policy be compared with a reorder rule?|Test both on the same unseen demand paths|Use different costs for each|Compare training scores alone
#Connected supply networks|Material flow across stages|Allocation and fulfilment
What is a supply network node?|A facility or stocking point|A delivery date|A price discount
What does a link between warehouse nodes represent?|A flow route|A fixed payroll cost|A barcode color
What is inventory in transit?|Shipped goods yet to arrive|Scrapped goods|Completed sales forecasts
What is the bullwhip effect?|Order variability amplifies upstream|Demand stays constant at every stage|Transit becomes instantaneous
What can reduce demand distortion?|Share point-of-sale data upstream|Batch orders less frequently in larger lots|Hide actual consumption
What does stage lead time measure?|Elapsed time to complete that stage|Average selling price|Total product mass
A shortage requires distributing stock across plants. Which decision is this?|Allocation|Calibration|Segmentation of images
Which constraint applies to stock distributed from one depot?|Total allocated cannot exceed available stock|Each site must receive all stock|Transport time must be zero
Which approach unifies store and online inventory?|Omnichannel|Separate isolated channels|Single-machine scheduling
Which factor favors air over sea for an urgent part?|Shorter transit time|Lower cost for every load|Greater bulk capacity
What is a useful measure of fulfilment performance?|Orders delivered on time and in full|Warehouse floor color|Supplier headcount
#Industrial IoT and digital twins|Connected assets and predictive maintenance|Simulation, ERP and digital twins
What does IoT connect to networks?|Physical devices|Only paper records|Only spreadsheets
Which signal helps identify bearing degradation?|Vibration trend|Order number|Machine paint thickness
Why timestamp sensor readings?|Align events across assets|Increase motor power|Eliminate measurement errors
What can a gateway do?|Aggregate device data|Physically replace a bearing|Set supplier prices
What distinguishes predictive maintenance?|Uses asset condition to anticipate failure|Waits for breakdown|Relies only on the calendar
Which measure detects excessive unnecessary maintenance alerts?|False alarm rate|Machine footprint|Storage capacity
What is the purpose of simulation?|Test behavior under alternative conditions|Guarantee future demand|Eliminate model validation
What does ERP integrate?|Business resources and transactions|Only raw vibration waveforms|Only mechanical drawings
What keeps a digital twin aligned with its asset?|Updated operational data|An archived design drawing|A one-time purchase order
How do engineers validate a throughput model?|Compare simulated output with measured output|Increase graphic detail|Change unit labels
Which experiment can be run on a line twin?|Test buffer sizes before physical changes|Issue a signed invoice|Repair a worn shaft
#Time series forecasting|Trends and seasonality|Forecasting in practice
What makes data a time series?|Observations indexed by time|Sorted part names|Random product codes
What is a trend?|Persistent long-term movement|One anomalous observation|A part identifier
A peak repeats every December. Which pattern is present?|Seasonality|Random noise only|Missing data
What does a naive one-step forecast use?|Last observation|Next actual observation|Largest future value
What is the three-period moving average of 9, 12 and 15?|12|15|9
A larger exponential smoothing alpha gives more weight to what?|Latest actual value|Oldest value only|Future observations
Which spreadsheet column should establish sequence?|Date or period|Product color|Operator name
How should future forecasting be tested?|Reserve later periods for testing|Train on future observations|Evaluate only fitted values
What is MAE for errors of -2 and 4?|3|1|6
Which metric can be undefined when actual demand is zero?|MAPE|MAE|RMSE
Persistent positive actual minus forecast errors suggest what?|Underforecasting|Overforecasting|Zero bias
#Intelligent logistics|Distribution planning|Routing and delivery performance
What does outbound logistics move?|Finished goods to customers|Payroll records|Tool drawings
Which activity consolidates shipments with minimal storage?|Cross-docking|Long-term warehousing|Batch machining
What does a distribution centre coordinate?|Receiving and dispatching goods|Motor control loops|Tool wear measurement
Which cost may rise as more local depots open?|Facility overhead|Distance to every local customer|Every shipment tariff
What measures time from order receipt to delivery?|Order cycle time|Economic order quantity|Product shelf life
Why consolidate compatible shipments?|Improve vehicle utilization|Guarantee zero travel time|Eliminate all demand variation
What does the classical travelling salesman problem seek?|Shortest closed tour visiting each stop once|Highest stock level|Most vehicles possible
What adds complexity in capacitated vehicle routing?|Fleet load limits|Product branding|Invoice fonts
A truck holds 8 tonnes. Minimum trips for 18 tonnes?|3|2|4
What restricts a customer visit to 9–11 am?|Time window|Order setup cost|Demand weight
A vehicle travels empty for 25 of 100 km. Empty distance share?|25%|75%|4%
#AI in manufacturing|Industrial machine learning|Model lifecycle and monitoring
What is a training label?|Known target outcome|A machine serial tag only|An optimizer setting
Which task predicts pass or fail from images?|Classification|Regression of temperature|Route planning
Which task predicts remaining life in hours?|Regression|Binary classification|Basket counting
Which learning approach groups unlabelled patterns?|Clustering|Supervised regression|Manual inspection
What is a feature in machine monitoring?|Measured vibration amplitude|The model file name|A dashboard title
What is a missed defect when defect is the positive class?|False negative|False positive|True negative
Why keep a separate test set?|Estimate performance on unseen data|Choose every tuning parameter|Increase training volume
What is data leakage?|Using information unavailable at prediction time|Losing a sensor connection|Dropping duplicate rows
What is input drift?|Input distributions change after deployment|A file is renamed|Training finishes early
Which metric measures the fraction of real defects detected?|Recall|Precision|Specificity
What supports reproducible retraining?|Versioned data, code and parameters|Only a screen capture|An unlogged manual change
`;
const cases = `
A press shop has networked machines, but operators retype every alarm. Which pilot best tests the value of connectivity?|Automatically route timestamped faults and compare response times|Replace every motor before collecting data|Archive photos of the alarm panel
Two plants use different codes for the same stoppage. What should precede a joint dashboard?|Map local codes to a shared fault dictionary|Sum downtime without classifying it|Remove the plant identifier
A component shop makes families of similar parts. Travel dominates lead time. Which layout merits a trial?|Cells organized by part family|A separate building for every machine type|Fixed-position assembly for every small part
An assembly line needs one unit every 60 seconds. Stations take 45, 72 and 38 seconds. Which intervention addresses the constraint?|Move 12 seconds of eligible work from station two to three|Accelerate station three alone|Increase input to station one
A plant ships to three towns at km 0, 10 and 40 with daily loads 2, 7 and 1. Which site minimizes weighted absolute distance?|km 10|km 0|km 40
Two depots each hold 80 units. A planner assigns 110 to the nearest depot and 30 to the other. What is missing?|Depot capacity constraints|Supplier payment terms|Unit selling prices
A cheaper imported casting costs ₹90 plus ₹18 freight. A local casting costs ₹104 delivered. Quality and timing match. Which choice minimizes landed cost?|Local by ₹4|Imported by ₹14|Imported by ₹4
A sole supplier provides a critical controller with a long qualification cycle. Which action reduces concentration risk?|Qualify a second source early|Reduce buffer stock immediately|Increase order size only
Of 500 maintenance orders, 100 include seals and 60 include both seals and grease. What is confidence for seals to grease?|60%|12%|20%
A warehouse orders 400 units under basic EOQ. Ordering cost falls to one quarter. What is the new EOQ?|200|100|800
A supplier delivers 5 days after ordering. Usage is 20 per day and safety stock is 30. What is the reorder point?|130|100|150
A bakery loses more on missed sales after a price change while overage cost stays fixed. What happens to its target demand quantile?|It rises|It falls|It stays fixed
A planner can buy before a known price rise but must pay storage charges. What model captures the trade-off over six months?|Multi-period cost optimization|Single-period sales ranking|Nearest-neighbour routing
An AI replenishment rule beats a baseline only when tested on quieter weeks. What should the team do?|Evaluate both on identical unseen demand sequences|Deploy the AI rule immediately|Drop all high-demand days
Retail sales vary by 5% while upstream orders vary by 30% around similar means. Which intervention targets amplification?|Share consumption data and replenish in smaller batches|Hide point-of-sale data|Increase minimum order batches
A website and shop both sell the last gearbox. What would prevent this conflict?|Shared real-time stock reservation|Separate overnight spreadsheets|More frequent price changes
A bearing sensor rises sharply whenever the motor runs faster. What should the analyst do before raising an alert?|Compare vibration at comparable speeds|Classify all speed changes as damage|Ignore speed and use one historical maximum
A virtual line predicts 900 parts but the plant produces 630 per shift. What should happen before buying equipment?|Check downtime and cycle assumptions against field data|Buy equipment based on the simulation|Change the display scale
Demand peaks every festival season. A flat average underestimates each peak. Which improvement should be tested?|Seasonal or event-based predictors|Alphabetical sorting of customers|Deleting peak periods
A parts forecast misses demand by 6, -3 and 0 units. Which MAE should be reported?|3 units|1 unit|9 units
A planner randomly splits overlapping time windows and obtains unusually low errors. Which check is most informative?|Retest using a later untouched period|Shuffle the rows again|Tune using the test targets
A fleet must serve 12 dealers with different unloading hours and truck sizes. Which model fits?|Capacitated routing with time windows|A single unconstrained tour|Basic economic order quantity
A carrier delivered 92 of 100 orders on time, but 7 of those were short. All others were late. What is OTIF?|85%|92%|99%
A camera detects 90 of 100 defective welds and flags 15 good welds. What is defect recall?|90%|85.7%|15%
After a lighting change, a vision model rejects more good parts. What should the team check first?|Compare recent images and verified labels with the training baseline|Treat all rejects as true defects|Delete old validation data
`;
const parse = text => text.trim().split('\n').map(row=>row.split('|'));
const diagnostics=parse(`Which factory record allows a product to be traced through a line?|Serial-linked operation history|Annual revenue|Department headcount
What acts on a command to produce physical motion?|Actuator|Database|Timestamp
Which unit is useful when comparing travel routes in a shop?|Metres per batch|Defects per million|Hours of training
What is a workstation?|A place where assigned tasks are performed|A purchase agreement|A daily sales target
Which site attribute influences delivery time?|Access to transport networks|Equipment paint color|Invoice format
Why map customers before choosing a depot?|To estimate service distances|To remove all uncertainty|To set motor speed
What is procurement lead time?|Time from ordering to receipt|Stock value at year-end|A unit's selling price
What does a vendor scorecard compare?|Supplier performance|Robot joint angles|Warehouse lighting
Which item is work in progress?|A partly assembled gearbox|Unopened raw steel|A shipped vehicle
Which event indicates a stockout?|Demand arrives with no available units|A new supplier qualifies|A machine completes a cycle
Which observation represents uncertainty?|Lead time ranges from 3 to 8 days|Each pack contains 12 units|A fixed tariff applies
What is a probability of zero associated with?|An impossible outcome in a finite model|A guaranteed sale|The most likely outcome
Which stage normally supplies a manufacturer with components?|Upstream supplier|Final retail customer|Warranty user
What identifies a specific stock keeping unit?|SKU code|Plant operating hours|Fleet speed
Which asset provides measured data to a connected system?|Networked temperature probe|Static equipment manual|Printed drawing
Which record supports maintenance planning?|Equipment failure history|Customer postcode alone|Corporate logo
Which record is suitable for daily demand forecasting?|Dated daily shipments|A machine drawing|An undated supplier directory
Which interval is the forecast horizon?|Future period to be predicted|Sensor voltage range|Part tolerance band
What is a delivery route?|Ordered stops for a vehicle|A list of part tolerances|Machine calibration data
What unit can describe truck payload?|Tonnes|Kilometres per hour|Days
What does model training use to learn patterns?|Examples from a dataset|A printer queue|An invoice template
Which input best supports automated visual inspection?|Consistently captured part images|Monthly payroll totals|Truck route lengths
`);
const modules = syllabus.trim().slice(1).split('\n#').map((block,i)=>{
 const [[name,...topics],...q]=parse(block);
 return {name,topics,tests:[[q[0],diagnostics[2*i],diagnostics[2*i+1]],q.slice(1,6),q.slice(6)]};
});
const finalQuestions=parse(cases);
