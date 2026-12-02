// words.js — the game's own dictionary: common English words, 3 to 8 letters.
// A submitted word must appear here and be buildable from the rack tiles.
const RAW = `
cat dog sun moon star fish bird tree leaf rain snow wind fire earth water stone river ocean
lake hill road town city home house door room wall floor roof chair table book page word song
music dance happy smile laugh dream sleep wake morning night today light dark bright shine glow
gold silver copper iron glass paper wood cloth bread cheese apple grape lemon peach melon berry
horse sheep goat cow pig hen duck frog bear wolf lion tiger zebra monkey snake whale shark crab
bread butter honey sugar salt pepper coffee tea milk juice cake pie soup salad rice pasta pizza
friend family mother father sister brother baby child people person man woman girl boy king queen
heart hand head eye ear nose mouth tooth tongue hair face neck arm leg foot knee back chest
shirt dress shoe hat coat glove scarf ring watch key bag box cup plate bowl spoon fork knife
car bus train plane boat ship bike road bridge park garden flower grass seed plant root branch
spring summer autumn winter season weather cloud storm thunder lightning rainbow frost ice heat
happy glad joyful merry proud brave kind gentle polite funny clever smart quick slow strong weak
big small large tiny huge tall short long wide narrow thick thin heavy light soft hard rough smooth
hot cold warm cool wet dry clean dirty fresh sweet sour bitter salty spicy loud quiet bright dim
good bad great fine nice lovely pretty plain simple easy hard ready early late young old new
run jump walk swim fly climb dance sing play read write draw paint cook eat drink sleep laugh cry
talk listen speak shout whisper ask answer help thank please welcome sorry yes maybe never always
often sometimes soon now then here there where when why how what who which this that these those
above below under over between beside behind front near far inside outside left right up down
one two three four five six seven eight nine ten first second third last next other another same
red blue green yellow orange purple pink brown black white gray golden silver violet crimson amber
time day week month year hour minute moment clock watch calendar monday friday sunday birthday
school teacher student lesson class exam question answer story poem letter number science history
art sport game ball team player winner prize medal race swim jump throw catch kick score goal
money coin dollar price shop store market buy sell pay cost cheap dear free rich poor bank
work job office boss team meeting plan idea project build make create design write code test ship
travel trip journey map ticket hotel beach island mountain forest desert valley cave cliff shore
wave tide echo reef pearl shell coral sand foam splash drift sail anchor harbor lighthouse beacon
bright candle lantern mirror window curtain carpet pillow blanket towel soap brush comb toothpaste
kitchen bathroom bedroom living dining hallway stairs basement attic garage porch balcony terrace
animal nature forest jungle meadow prairie tundra glacier volcano canyon waterfall stream pond marsh
eagle owl hawk robin sparrow penguin ostrich peacock flamingo parrot toucan falcon raven crow dove
salmon trout bass perch pike herring sardine tuna cod haddock halibut sturgeon catfish goldfish
oak pine maple birch cedar willow poplar elm ash beech chestnut walnut almond hazel juniper spruce
rose tulip daisy lily iris violet orchid sunflower lavender jasmine lilac poppy marigold daffodil
carrot potato tomato onion garlic ginger pepper cucumber lettuce cabbage spinach broccoli cauliflower
banana orange mango papaya kiwi fig date plum pear cherry apricot nectarine avocado coconut pineapple
violin guitar piano trumpet flute clarinet cello harp drum banjo mandolin harmonica accordion oboe
doctor nurse patient medicine hospital clinic pharmacy dentist surgeon therapy vitamin bandage fever
captain sailor pilot driver farmer baker butcher tailor painter writer singer actor dancer teacher
library museum theater cinema concert gallery festival parade carnival circus market fair bazaar plaza
castle palace temple church mosque synagogue tower fortress dungeon throne crown jewel sceptre banner
dragon wizard witch knight warrior archer shield sword spear arrow helmet armor potion spell quest
treasure pirate island compass telescope map chest gold silver ruby emerald sapphire diamond pearl
rocket planet comet asteroid meteor galaxy nebula orbit lunar solar eclipse gravity telescope astronaut
computer keyboard mouse screen laptop tablet phone camera printer speaker battery cable charger robot
bicycle motorcycle scooter skateboard roller skates helmet gloves backpack tent campfire lantern map
winter summer spring autumn harvest blossom pollen nectar honeycomb beehive butterfly caterpillar cocoon
thunder lightning rainbow sunshine moonlight starlight twilight dawn dusk midnight midday afternoon evening
journey adventure voyage expedition safari trek hike climb dive swim sail row paddle surf ski skate
puzzle riddle mystery secret clue treasure hunt maze labyrinth cipher code signal beacon lantern flare
garden orchard vineyard meadow pasture barn stable fence gate path trail bridge tunnel tower windmill
harbor dock pier quay marina lighthouse buoy anchor sail mast rudder keel deck cabin galley hammock
kitchen kettle toaster oven fridge freezer pantry cupboard drawer shelf counter sink faucet stove
bedroom pillow mattress blanket quilt sheet curtain wardrobe dresser mirror lamp rug closet hanger
bathroom shower bathtub towel soap shampoo toothbrush toothpaste mirror faucet toilet tissue sponge
office desk chair computer printer paper pencil notebook folder binder calendar clock telephone meeting
school classroom blackboard chalk desk chair book pencil ruler eraser backpack lunchbox playground
happy joyful cheerful delighted thrilled excited amazed surprised proud grateful hopeful confident calm
brave bold fearless daring heroic mighty powerful gentle tender caring loving friendly cheerful merry
clever wise witty sharp bright brilliant curious eager keen alert awake lively energetic active swift
quiet silent peaceful serene tranquil gentle soft mellow soothing restful cozy snug warm sheltered safe
bright radiant glowing shining sparkling glittering dazzling luminous vivid colorful vibrant brilliant
ancient antique vintage classic timeless eternal immortal legendary mythical magical mystical enchanted
modern futuristic digital electric magnetic atomic cosmic stellar lunar solar terrestrial aquatic aerial
rapid swift speedy hasty hurried urgent instant sudden abrupt brief fleeting momentary temporary transient
steady stable sturdy solid firm rigid tough durable resilient flexible elastic supple pliable bendy
rough coarse gritty jagged spiky prickly thorny bristly hairy fuzzy fluffy feathery scaly slimy glossy
sweet sugary honeyed syrupy candied fruity juicy ripe tender succulent delicious tasty savory flavorful
bitter sour tart tangy acidic sharp pungent spicy peppery fiery hot zesty aromatic fragrant scented
melody harmony rhythm tempo chorus verse refrain anthem ballad lullaby serenade nocturne sonata symphony
poem poet poetry verse rhyme meter stanza couplet sonnet haiku ballad epic saga legend fable tale
story novel chapter plot hero heroine villain narrator setting climax ending prologue epilogue sequel
painting canvas portrait landscape sketch drawing sculpture statue mural fresco mosaic tapestry pottery
theater stage actor actress director script scene act curtain audience applause encore rehearsal costume
dance ballet waltz tango salsa rumba foxtrot jitterbug ballet dancer choreographer rhythm tempo beat
sport soccer tennis golf hockey rugby cricket baseball basketball volleyball badminton squash fencing
running jumping swimming diving rowing sailing surfing skiing skating climbing hiking camping fishing
morning breakfast sunrise coffee toast cereal pancake waffle omelette bacon sausage muffin bagel jam
lunch sandwich soup salad pasta pizza burger taco burrito sushi ramen noodle dumpling curry stew
dinner roast grilled baked fried steamed boiled mashed seasoned garnished served plated shared tasted
dessert cake pie pudding custard mousse sorbet gelato brownie cookie biscuit crumble trifle parfait
drink water juice soda lemonade smoothie milkshake cocoa coffee espresso latte cappuccino mocha herbal
fruit apple banana orange grape lemon lime peach pear plum mango melon berry cherry kiwi fig date
vegetable carrot potato onion garlic tomato pepper cucumber lettuce cabbage spinach broccoli pea bean
animal mammal reptile amphibian insect arachnid crustacean mollusc fish bird predator prey herbivore
forest jungle desert tundra savanna wetland grassland mountain valley canyon plateau glacier volcano
weather sunny cloudy rainy snowy windy stormy foggy misty frosty humid dry warm cool cold hot mild
season spring summer autumn winter monsoon harvest blossom snowfall thaw freeze melt bloom wither
ocean sea bay gulf strait channel lagoon reef atoll island peninsula cape harbor estuary delta shore
river stream creek brook waterfall rapids current eddy whirlpool cascade spring well reservoir dam
mountain peak summit ridge slope cliff ledge cave cavern grotto tunnel mine quarry boulder pebble
sky cloud star moon sun planet comet meteor asteroid galaxy nebula constellation eclipse aurora horizon
earth soil clay sand gravel rock stone boulder pebble crystal mineral gem metal ore coal diamond
plant seed sprout stem leaf branch root flower petal pollen nectar fruit berry nut cone bark moss
tree forest woodland grove orchard plantation timber lumber log stump twig branch canopy shade nest
bird feather wing beak talon nest egg chick flock migration song chirp twitter warble screech hoot
fish fin scale gill tail spawn school shoal reef coral kelp algae plankton tide current wave foam
insect ant bee wasp beetle butterfly moth dragonfly grasshopper cricket ladybird firefly mosquito fly
mammal dog cat horse cow pig sheep goat deer bear wolf fox rabbit mouse squirrel beaver otter seal
reptile snake lizard turtle crocodile alligator gecko chameleon python cobra viper boa tortoise skink
bright light lamp candle lantern torch beacon flare spark flame ember ash smoke soot charcoal blaze
sound noise music song melody harmony rhythm beat drum bell chime whistle hum buzz roar rumble echo
color red orange yellow green blue purple pink brown black white gray silver gold bronze copper
shape circle square triangle rectangle pentagon hexagon octagon oval sphere cube cone cylinder pyramid
number zero one two three four five six seven eight nine ten dozen hundred thousand million billion
letter alphabet vowel consonant syllable word sentence paragraph chapter page book story poem letter
language english french spanish german italian portuguese dutch swedish norwegian danish finnish polish
country city town village capital province district county region territory nation kingdom republic empire
people person human man woman child baby adult elder youth teenager infant toddler senior citizen
family mother father sister brother cousin aunt uncle nephew niece grandma grandpa husband wife spouse
friend companion partner colleague neighbor teammate classmate roommate playmate penpal ally rival foe
work job career profession occupation trade craft skill talent ability expertise experience training study
money coin bill dollar euro pound yen rupee peso franc krona dinar dirham riyal rand real lira
travel journey trip tour voyage cruise flight drive ride hike trek safari expedition adventure quest
home house apartment cottage cabin villa mansion palace castle cottage bungalow townhouse duplex loft
room kitchen bathroom bedroom hallway living dining office studio attic basement garage porch balcony
furniture chair table desk sofa couch bed wardrobe dresser shelf cabinet drawer chest bench stool
clothing shirt pants dress skirt coat jacket sweater hoodie jeans shorts socks shoes boots sandals
food bread cheese butter milk egg bacon sausage ham turkey chicken beef pork lamb fish shrimp crab
drink water tea coffee juice soda wine beer cider lemonade smoothie milkshake cocoa espresso latte
sport game match race tournament championship league cup medal trophy prize winner champion record
music song album concert band singer guitarist drummer pianist violinist cellist trumpeter flutist
movie film cinema theater actor actress director producer script scene camera studio premiere sequel
book novel story poem essay article journal magazine newspaper comic manga graphic chapter volume
art painting drawing sculpture photography pottery weaving knitting sewing embroidery quilting collage
science physics chemistry biology geology astronomy ecology botany zoology anatomy physiology genetics
math algebra geometry calculus statistics probability arithmetic fraction decimal percent ratio equation
history ancient medieval modern empire kingdom revolution war peace treaty dynasty civilization culture
geography continent ocean mountain river desert island peninsula valley plateau glacier volcano canyon
weather climate temperature rainfall snowfall humidity pressure wind storm thunder lightning rainbow
health doctor nurse medicine hospital clinic pharmacy therapy surgery vaccine vitamin exercise diet
school student teacher lesson class homework exam grade degree diploma college university library
computer software hardware internet website email password keyboard mouse screen printer laptop tablet
phone camera television radio speaker headphone microphone battery charger cable adapter router modem
car bus train plane boat ship bicycle motorcycle scooter helicopter submarine rocket satellite drone
road street avenue boulevard highway bridge tunnel intersection roundabout sidewalk crosswalk traffic
city park museum library theater restaurant cafe bakery market shop mall hotel station airport harbor
nature forest mountain river ocean lake island desert valley meadow jungle tundra glacier volcano
animal bird fish mammal reptile insect amphibian predator prey habitat species wildlife conservation
plant flower tree grass herb shrub vine fern moss algae fungus mushroom lichen cactus succulent
season spring summer autumn winter harvest blossom snowfall rainfall sunshine moonlight starlight
time morning afternoon evening night midnight dawn dusk sunrise sunset today tomorrow yesterday
emotion happy sad angry afraid surprised disgusted joyful sorrowful anxious excited calm proud shy
personality kind brave clever funny gentle polite honest loyal patient generous humble confident
action run jump walk swim fly climb dance sing play read write draw paint cook eat drink sleep
think learn teach study practice remember forget understand imagine dream plan decide choose create
speak talk listen whisper shout laugh cry smile frown nod wave point clap cheer boo hiss sigh
move push pull lift carry throw catch kick hit bounce roll slide spin twist bend stretch reach
make build create design invent craft shape mold carve sew knit weave paint draw write compose
open close lock unlock push pull turn twist press squeeze shake stir pour fill empty spill splash
start begin finish end stop pause continue repeat restart resume complete achieve succeed fail try
help assist support guide teach coach mentor advise encourage comfort protect rescue save heal cure
love like enjoy prefer admire adore cherish treasure appreciate respect trust believe hope wish dream
hate dislike fear dread worry doubt regret envy resent despise loathe detest abhor scorn mock
see look watch observe notice spot glimpse stare glance peek peer scan examine inspect survey view
hear listen sound noise music song voice whisper shout scream laugh cry sigh gasp murmur chant
smell scent aroma fragrance odor perfume stink whiff bouquet essence musk spice herb flower smoke
taste flavor sweet sour bitter salty spicy savory tangy tart rich creamy crunchy chewy tender
touch feel texture smooth rough soft hard warm cold wet dry sticky slippery fuzzy prickly silky
bright dark light shadow shade glow shine sparkle glitter shimmer gleam flash flicker blaze beam
quiet loud silent noisy soft gentle harsh shrill deep high low mellow resonant echoing thunderous
fast slow quick rapid swift speedy hasty sluggish gradual steady sudden abrupt instant delayed early
big small huge tiny enormous miniature gigantic massive colossal immense vast spacious cramped narrow
hot cold warm cool freezing boiling chilly frosty icy steamy humid dry damp wet soaked parched
happy joyful cheerful merry glad delighted thrilled ecstatic elated blissful content satisfied pleased
sad sorrowful gloomy melancholy depressed miserable unhappy tearful mournful dreary bleak somber grim
angry furious enraged irate annoyed irritated frustrated outraged livid seething fuming cross mad
afraid scared frightened terrified panicked anxious nervous worried uneasy tense apprehensive fearful
brave courageous fearless bold daring heroic valiant gallant intrepid audacious confident resolute
kind gentle caring loving tender compassionate generous charitable benevolent humane merciful gracious
clever smart intelligent brilliant wise witty sharp astute shrewd perceptive insightful knowledgeable
funny humorous amusing comical hilarious witty playful silly goofy whimsical entertaining delightful
beautiful pretty lovely gorgeous stunning elegant graceful charming attractive handsome radiant splendid
ugly plain homely unattractive hideous grotesque unsightly dreadful awful terrible horrible ghastly
good great excellent superb outstanding wonderful fantastic marvelous splendid terrific awesome amazing
bad poor terrible awful dreadful horrible atrocious appalling abysmal inferior mediocre substandard
easy simple effortless straightforward uncomplicated manageable achievable feasible attainable doable
hard difficult challenging tough demanding strenuous arduous laborious taxing rigorous complex intricate
new fresh novel original innovative creative inventive groundbreaking revolutionary pioneering unique
old ancient antique vintage aged elderly senior mature ripe seasoned experienced veteran classic
young youthful juvenile adolescent teenage infantile childish immature tender fresh green naive
strong powerful mighty sturdy robust durable resilient tough firm solid stable secure steadfast
weak feeble frail fragile delicate brittle flimsy infirm vulnerable helpless powerless defenseless
rich wealthy affluent prosperous opulent luxurious lavish abundant plentiful ample copious bountiful
poor needy destitute impoverished penniless broke bankrupt deprived disadvantaged underprivileged
happy bright cheerful sunny radiant glowing sparkling shimmering gleaming luminous brilliant vivid
echo tide reef wave pearl coral shell foam drift sail harbor beacon lantern compass treasure island
quest riddle puzzle maze cipher secret clue mystery legend saga myth fable tale story poem song
crown jewel throne castle dragon wizard knight shield sword arrow potion spell charm amulet talisman
garden flower blossom petal pollen nectar honey bee butterfly ladybird dragonfly firefly cricket
mountain summit glacier waterfall canyon cavern crystal diamond ruby emerald sapphire topaz opal
ocean current whirlpool cascade lagoon atoll peninsula estuary delta marsh wetland mangrove kelp
forest canopy understory fern moss lichen mushroom toadstool acorn pinecone chestnut walnut hazel
desert dune oasis mirage cactus succulent scorpion rattlesnake coyote roadrunner tumbleweed canyon
arctic tundra glacier iceberg penguin polar walrus narwhal beluga seal fox hare owl reindeer
tropical jungle monsoon orchid toucan parrot monkey jaguar sloth tapir capybara anaconda piranha
savanna acacia baobab giraffe elephant zebra rhino hippo lion cheetah leopard hyena wildebeest
meadow wildflower clover daisy buttercup poppy lavender heather bluebell primrose snowdrop crocus
orchard apple pear plum cherry peach apricot nectarine quince medlar mulberry fig olive almond
vineyard grape vine trellis harvest vintage cellar barrel cork bottle goblet decanter sommelier
bakery croissant baguette sourdough brioche muffin cupcake brownie blondie macaron eclair tart pie
cafe espresso cappuccino latte mocha macchiato cortado affogato biscotti croissant pain chocolat
market bazaar stall vendor merchant artisan craftsman potter weaver jeweler blacksmith carpenter
festival carnival parade fireworks lantern bonfire harvest solstice equinox celebration ceremony ritual
library archive manuscript scroll parchment quill inkwell bookshelf ladder reading study scholar
museum gallery exhibit artifact relic fossil skeleton dinosaur mammoth sabertooth trilobite amber
theater opera ballet symphony orchestra conductor soprano tenor baritone chorus ensemble quartet
stadium arena colosseum amphitheater auditorium pavilion grandstand bleachers scoreboard floodlight
harbor lighthouse foghorn breakwater jetty pier dock wharf quay marina boathouse slipway drydock
railway locomotive carriage platform station tunnel viaduct signal crossing junction depot siding
airport runway terminal hangar control tower baggage carousel departure arrival passport customs
hospital ward clinic surgery pharmacy laboratory radiology cardiology neurology pediatrics oncology
university campus lecture seminar tutorial laboratory library dormitory cafeteria auditorium gymnasium
`;
export const WORDS = [...new Set(RAW.trim().split(/\s+/).filter(w => w.length >= 3 && w.length <= 8))];
export const WORD_SET = new Set(WORDS);
export function isWord(w) { return WORD_SET.has(String(w).toLowerCase()); }
