# 50 more stories, part 3: the life of Jesus (birth to Galilee).
# img "nt:ID" = a page of "Nowy Testament Pana naszego Jezusa Chrystusa 1892 (ID).jpg", cropped to the engraving.
NEW = [
 ("magi", "nt:94130756", "The Wise Men Follow the Star", ("Matthew",2,9,11), "Strangers from far away came looking for a king, and found a child.", "bethlehem"),
 ("flight-egypt", "crop:Dore - Flight into Egypt.jpg", "The Flight into Egypt", ("Matthew",2,13,15), "The Savior of the world became a refugee.", "egypt"),
 ("temptation", "nt:94130939", "Jesus Tempted in the Desert", ("Matthew",4,1,4), "Forty days hungry, and three lies he refused.", "judean-desert"),
 ("nazareth-synagogue", "nt:94131383", "Jesus in the Synagogue at Nazareth", ("Luke",4,16,21), "“Today this scripture is fulfilled in your hearing.”", "nazareth"),
 ("boat-preaching", "nt:94131400", "Jesus Teaches from a Boat", ("Luke",5,1,3), "The crowd pressed in, so he pushed out a little from shore.", "capernaum"),
 ("leper", "nt:94131058", "Jesus Heals a Leper", ("Matthew",8,1,3), "Nobody touched lepers. Jesus did.", "galilee"),
 ("healing-sick", "Jésus guérit les malades, par Gustave Doré.jpg", "Jesus Heals the Sick", ("Matthew",8,16,17), "At sunset the whole town came to the door.", "capernaum"),
 ("demoniac-boy", "DoreJesusHealingtheLunatic.jpg", "“I Believe, Help My Unbelief”", ("Mark",9,19,23), "A desperate father’s honest prayer.", "galilee"),
 ("good-samaritan", "nt:94131438", "The Good Samaritan", ("Luke",10,33,35), "Who is my neighbor? The answer surprised everyone.", "jericho-road"),
 ("lazarus", "nt:94131686", "Jesus Raises Lazarus", ("John",11,41,44), "Jesus wept. Then he called a dead man out of the tomb.", "bethany"),
 ("temple-cleansing", "nt:94131300", "Jesus Clears the Temple", ("Matthew",21,12,13), "“My house shall be called a house of prayer.”", "jerusalem"),
 ("widows-mite", "nt:94131309", "The Widow’s Two Coins", ("Mark",12,41,44), "The smallest gift in the Temple was the biggest.", "jerusalem"),
 ("carrying-cross", "nt:94131589", "Jesus Carries the Cross", ("John",19,16,17), "He carried what we could not.", "jerusalem"),
]
AFTER = {"magi":"nativity","flight-egypt":"magi","temptation":"baptism","nazareth-synagogue":"cana","boat-preaching":"nazareth-synagogue",
 "leper":"sermon","healing-sick":"leper","demoniac-boy":"transfiguration","good-samaritan":"adulteress","lazarus":"publican",
 "temple-cleansing":"palm-sunday","widows-mite":"tribute","carrying-cross":"ecce-homo"}
L = {}
L["magi"] = """Jesus was born in Bethlehem, a small town in Judea, during the reign of King Herod. Some time after his birth, wise men from the East arrived in Jerusalem. The Bible calls them magi. They were probably scholars who studied the stars, perhaps from Persia or Babylon. The Bible doesn't say exactly how many there were, but tradition has said three, because of their three gifts, and later tradition gave them the names Caspar, Melchior and Balthasar.

They asked, where is the one who has been born king of the Jews? We saw his star when it rose and have come to worship him.

King Herod was deeply disturbed. He was a cruel and jealous ruler who had even killed members of his own family to protect his throne. He called the chief priests and teachers of the law and asked where the Messiah was to be born. They answered, in Bethlehem, because the prophet Micah wrote, out of you, Bethlehem, will come a ruler who will shepherd my people Israel.

Herod secretly met with the wise men and said, go and search carefully for the child. When you find him, report to me, so that I too may go and worship him. But he was lying.

The wise men set out, and the star they had seen went ahead of them until it stopped over the place where the child was. When they saw the star, they were overjoyed. They came to the house and saw the child with his mother Mary. They bowed down and worshiped him. Then they opened their treasures and gave him gifts of gold, frankincense and myrrh.

Christians have long seen meaning in these gifts. Gold is for a king. Frankincense, burned in worship, is for God. Myrrh, used to prepare bodies for burial, pointed to his death.

Having been warned in a dream not to go back to Herod, they returned to their country by another way.

Why does this matter? The wise men were not Jews. They were foreigners, the first outsiders to come and worship Jesus. From the very beginning, the Gospel shows that Jesus came for the whole world. The Church celebrates this on the feast of the Epiphany, which means showing or revealing.

What does this mean for us today? The wise men traveled a long way, at great cost, to find Jesus. Seeking God takes effort and persistence. When they found him, they gave him their best. And after meeting Jesus, they went home by another way. Meeting Jesus changes our direction."""
L["flight-egypt"] = """After the wise men left, an angel of the Lord appeared to Joseph in a dream. Get up. Take the child and his mother and escape to Egypt. Stay there until I tell you, for Herod is going to search for the child to kill him.

Joseph got up that very night. He took Mary and the baby Jesus and left for Egypt. It was a journey of about a hundred miles or more through desert, on foot or by donkey, with a young child. The Bible doesn't describe the journey, but many legends grew up about it, and Christians in Egypt still honor places where they believe the Holy Family stayed.

When Herod realized the wise men had tricked him, he was furious. He gave orders to kill all the boys in Bethlehem and the area around it who were two years old and under. The Church remembers these children as the Holy Innocents. Matthew says this fulfilled Jeremiah's words: a voice is heard in Ramah, weeping and great mourning, Rachel weeping for her children.

The Holy Family stayed in Egypt until Herod died. Then an angel appeared to Joseph again in a dream and told him it was safe to go back. Because Herod's son was ruling in Judea, Joseph took his family north to Galilee, and they settled in the town of Nazareth.

Matthew points out that this fulfilled what the prophet Hosea wrote: out of Egypt I called my son. Long ago, God had brought the people of Israel out of slavery in Egypt. Now Jesus, God's Son, relived Israel's story. He went down to Egypt and came out again.

Why does this matter? The Son of God spent his first years as a refugee, fleeing violence in a foreign land. He knew danger, poverty, and homelessness from the very start. Joseph, who never speaks a single word in the Gospels, is shown here as a man who listened to God and acted immediately to protect his family.

What does this mean for us today? Jesus understands what it is like to be uprooted, afraid, and far from home. Many families today are forced to flee their homes, and Christians are called to treat them with compassion. Joseph's example also speaks to every parent and spouse. Faithfulness often means quiet, immediate obedience, getting up in the night to protect the people God has given us."""
L["temptation"] = """Right after Jesus was baptized in the Jordan River, the Spirit led him into the desert. The Judean desert is a harsh, rocky wilderness between Jerusalem and the Dead Sea. Jesus stayed there for forty days, fasting. At the end of it he was hungry.

Then the devil came to tempt him. If you are the Son of God, tell these stones to become bread.

Jesus answered with a verse from Deuteronomy. It is written, man shall not live on bread alone, but on every word that comes from the mouth of God.

Then the devil took him to the holy city, Jerusalem, and stood him on the highest point of the Temple. If you are the Son of God, throw yourself down. For it is written, he will command his angels to catch you, so you won't even hurt your foot on a stone. This time the devil quoted Scripture himself, from Psalm 91, twisting its meaning.

Jesus answered, it is also written, do not put the Lord your God to the test.

Finally the devil took him to a very high mountain and showed him all the kingdoms of the world and their glory. All this I will give you, if you will bow down and worship me.

Jesus said, away from me, Satan! For it is written, worship the Lord your God, and serve him only. Then the devil left him, and angels came and took care of him.

Why does this matter? Forty days in the desert echoes Israel's forty years in the wilderness. Israel was tested there and often failed: they complained about food, they tested God, and they worshiped a golden calf. Jesus faced the same three tests and did not fail. All three of his answers come from Deuteronomy, from the time Israel was in the desert. Where Israel fell, Jesus stood.

The temptations were also about what kind of Messiah he would be. Use your power for yourself. Prove yourself with a spectacle. Take the world without the cross. Jesus refused every shortcut.

The letter to the Hebrews says Jesus was tempted in every way, just as we are, yet without sin. That is why he understands us. The Church's forty days of Lent come from this story.

What does this mean for us today? Temptation often comes when we are tired, hungry, or alone. It often sounds reasonable, and it can even quote the Bible. Jesus shows us how to fight it: by knowing God's word well, and by keeping our worship for God alone."""
L["nazareth-synagogue"] = """After his time in the desert, Jesus began teaching in the synagogues of Galilee, and news about him spread everywhere. Then he came to Nazareth, the small town where he had grown up.

On the Sabbath day he went into the synagogue, as he usually did. The synagogue was where the people gathered every week to pray and hear the Scriptures. Jesus stood up to read, and the scroll of the prophet Isaiah was handed to him. He unrolled it and found the place where it was written:

The Spirit of the Lord is upon me, because he has anointed me to bring good news to the poor. He has sent me to proclaim freedom for the prisoners and recovery of sight for the blind, to set the oppressed free, and to proclaim the year of the Lord's favor.

Then he rolled up the scroll, gave it back to the attendant, and sat down. In those days a teacher sat down to teach. The eyes of everyone in the synagogue were fixed on him. He said, today this scripture is fulfilled in your hearing.

At first everyone spoke well of him and was amazed at his gracious words. But then they started asking, isn't this Joseph's son? They had known him as a boy. They had watched him work as a carpenter.

Jesus knew what they were thinking. He said, no prophet is accepted in his hometown. He reminded them that in the time of the prophet Elijah, God sent him to help a widow who was not an Israelite. And in the time of Elisha, the only leper healed was Naaman, a Syrian.

When the people heard this, they were furious. God's blessing going to outsiders? They got up, drove him out of town, and took him to the edge of the hill the town was built on, to throw him off the cliff. But Jesus walked right through the crowd and went on his way.

Why does this matter? This was like Jesus' mission statement. He came to bring good news to the poor, freedom to captives, sight to the blind, and the year of the Lord's favor, God's great time of release and forgiveness. Luke puts this story at the start of Jesus' ministry so we understand everything that follows.

What does this mean for us today? Sometimes the people who know us best find it hardest to believe God is working through us. And sometimes we find it hardest to see God working in the familiar. Jesus' mission is still the same: good news for the poor, the hurting, and the trapped. Christians are called to share in that mission."""
L["boat-preaching"] = """Early in his ministry, Jesus often taught near the Sea of Galilee. It is really a large freshwater lake, about thirteen miles long and eight miles wide, surrounded by hills. Fishing villages like Capernaum, Bethsaida and Magdala lined its shores. Luke calls it the Lake of Gennesaret.

One day Jesus was standing by the lake, and so many people crowded around him to hear the word of God that he was being pushed toward the water.

He saw two fishing boats at the water's edge. The fishermen had left them there and were washing their nets after a long night of work. Jesus got into one of the boats. It belonged to Simon, whom Jesus would later name Peter. Jesus asked him to put out a little way from the shore. Then he sat down and taught the crowd from the boat.

The shoreline near Capernaum has natural slopes that curve like an amphitheater. A voice speaking from the water carries well across the surface. The boat became Jesus' pulpit.

When he finished speaking, Jesus said to Simon, put out into deep water, and let down your nets for a catch. Simon answered, Master, we worked hard all night and caught nothing. But because you say so, I will let down the nets.

When they did, they caught so many fish that their nets began to break. They signaled to their partners James and John in the other boat to come help. They filled both boats so full that they began to sink.

Simon Peter fell at Jesus' knees. Go away from me, Lord. I am a sinful man! Jesus said, don't be afraid. From now on you will fish for people. So they pulled their boats up on shore, left everything, and followed him.

Why does this matter? Jesus borrowed an ordinary fisherman's boat and turned it into the place where God's word was preached. Then he called that fisherman to follow him. Peter's boat became an early Christian picture of the Church, carrying the word of God to the world.

What does this mean for us today? Jesus often begins with what we already have. A boat. A skill. A job. He asks to use it, and then he asks us to trust him beyond what makes sense to us. Peter obeyed even though he was tired and doubted it would work. Because you say so is still a good prayer. And when we see who Jesus is, we often see our own sin more clearly too. But Jesus does not send us away. He says, don't be afraid."""
L["leper"] = """Jesus came down from the mountainside after teaching the crowds, and large crowds followed him. A man with leprosy came and knelt before him.

In Bible times, leprosy was a name for several serious skin diseases. The law of Moses said that a person with leprosy had to live apart from everyone else, outside the town. He had to wear torn clothes, leave his hair uncombed, cover the lower part of his face, and call out, unclean, unclean, whenever anyone came near. Lepers could not go to the Temple or the synagogue. They could not hug their families. Many people believed the disease was a punishment from God. A leper was sick, poor, lonely, and shamed all at once.

This man knelt before Jesus and said, Lord, if you are willing, you can make me clean. He did not doubt Jesus' power. He wondered whether Jesus would want to.

Jesus reached out his hand and touched the man. Mark says Jesus was moved with compassion. No one touched lepers. Touching one made a person unclean too. This man may not have felt another human being's touch in years. Jesus said, I am willing. Be clean. And immediately the man was cleansed of his leprosy.

Normally the uncleanness of the leper would pass to the one who touched him. But with Jesus it went the other way. His holiness and health passed to the leper.

Then Jesus told him, don't tell anyone. But go, show yourself to the priest and offer the gift Moses commanded, as a testimony to them. The law had a ceremony for a healed leper, so that he could officially return to his community. Jesus wanted him fully restored, not just healed, but welcomed back to his family, his town, and worship. According to Mark, the man was so happy that he told everyone anyway.

Why does this matter? Jesus could have healed the man with a word from a distance. He did that other times. But he chose to touch him. He healed the man's body, and he also healed his loneliness and shame.

What does this mean for us today? Many people today feel like outsiders: the sick, the lonely, the addicted, the ashamed. Jesus is willing. He is not afraid to come close to what others avoid. We can bring him anything with that same prayer: Lord, if you are willing. And as his followers, we are called to reach out to the people others keep at a distance."""
L["healing-sick"] = """Capernaum was a fishing town on the north shore of the Sea of Galilee. Jesus made it his home base during his ministry in Galilee. Peter and Andrew lived there.

One Sabbath, Jesus taught in the synagogue in Capernaum, and the people were amazed, because he taught with authority. A man there with an evil spirit cried out, and Jesus set him free. Then Jesus went to Peter's house. Peter's mother-in-law was in bed with a high fever. Jesus took her hand and helped her up. The fever left her, and she got up and began to serve them.

News spread quickly through the town. But the Sabbath rules did not allow people to carry burdens, so they waited. That evening, as soon as the sun went down and the Sabbath was over, people brought to Jesus all who were sick and those troubled by demons. Mark says the whole town gathered at the door.

Picture it: the blind being led by the hand, the lame carried on mats, mothers with sick children, people with fevers, people others were afraid of. Luke says Jesus laid his hands on each one of them and healed them.

Matthew says this fulfilled what the prophet Isaiah said: he took up our infirmities and carried our diseases. Those words come from Isaiah chapter fifty-three, the chapter about the Suffering Servant, who would be wounded for our sins.

Very early the next morning, while it was still dark, Jesus got up and went off to a lonely place to pray. Simon and the others went looking for him. When they found him, they said, everyone is looking for you! But Jesus said, let us go somewhere else, to the nearby villages, so I can preach there too. That is why I have come.

Why does this matter? Jesus' healings showed that God's kingdom was arriving. They were signs of what God will do completely in the end, when there will be no more sickness, pain or death. Jesus cared for people one at a time, laying his hands on each one. But he never let the crowds distract him from prayer or from his main mission of proclaiming the good news.

What does this mean for us today? We can bring our sick and our troubled to Jesus, like the people of Capernaum did. Peter's mother-in-law shows us the right response to being healed: she got up and served. And Jesus shows us the balance we need. Even in his busiest seasons, he found time alone with the Father."""
L["demoniac-boy"] = """Jesus had just come down from the mountain where he was transfigured before Peter, James and John. At the bottom of the mountain, a large crowd had gathered around his other disciples, and teachers of the law were arguing with them.

A man came out of the crowd. Teacher, I brought you my son. He has a spirit that has robbed him of speech. Whenever it seizes him, it throws him to the ground. He foams at the mouth, grinds his teeth, and becomes rigid. I asked your disciples to drive out the spirit, but they could not.

Jesus said, you unbelieving generation, how long shall I stay with you? Bring the boy to me. When the spirit saw Jesus, it immediately threw the boy into a convulsion. He fell to the ground and rolled around, foaming at the mouth.

Jesus asked the father, how long has he been like this? From childhood, he answered. It has often thrown him into fire or water to kill him. But if you can do anything, take pity on us and help us.

If you can? said Jesus. Everything is possible for one who believes.

Immediately the boy's father cried out, I do believe. Help me overcome my unbelief!

When Jesus saw that a crowd was running to the scene, he commanded the evil spirit to leave the boy and never enter him again. The spirit shrieked, shook the boy violently, and came out. The boy looked so much like a corpse that many said, he is dead. But Jesus took him by the hand and lifted him up, and he stood up. Luke adds that Jesus gave him back to his father.

Later, the disciples asked Jesus privately, why couldn't we drive it out? He answered, this kind can come out only by prayer.

Why does this matter? This father had been watching his son suffer for years. He had probably tried everything. Then even Jesus' disciples had failed. His faith was weak and worn out. But he was honest. He did not pretend to have more faith than he had. He brought both his belief and his unbelief to Jesus, and Jesus answered.

What does this mean for us today? We do not need perfect faith to come to Jesus. We can pray that father's prayer: I believe. Help my unbelief. Many parents carry long, heavy worries about their children. Jesus welcomes those prayers, even when we are tired and unsure. And the disciples learned that some battles are only won through prayer."""
L["good-samaritan"] = """An expert in the law of Moses stood up to test Jesus. Teacher, what must I do to inherit eternal life? Jesus asked him, what is written in the law? The man answered well. Love the Lord your God with all your heart, soul, strength and mind, and love your neighbor as yourself. Jesus said, you have answered correctly. Do this and you will live.

But the man wanted to justify himself, so he asked, and who is my neighbor? In those days many people believed a neighbor meant only their own people.

Jesus answered with a story. A man was going down from Jerusalem to Jericho. That road was steep, rocky, and lonely. It drops about three thousand feet over seventeen miles through the desert, and it was famous for robbers. The man was attacked. The robbers stripped him, beat him, and left him half dead by the side of the road.

A priest happened to be going down the same road. When he saw the man, he passed by on the other side. A Levite, a Temple worker, came by too. He also passed by on the other side. Maybe they were afraid. Maybe they did not want to become ritually unclean by touching what might be a dead body. Jesus does not say.

But a Samaritan, as he traveled, came where the man was. Jews and Samaritans had hated each other for centuries. Jews saw Samaritans as half-breeds and heretics. For Jesus' listeners, a Samaritan was the last person you would expect to be the hero.

When the Samaritan saw the man, he took pity on him. He went to him and bandaged his wounds, pouring on oil and wine to clean and soothe them. Then he put the man on his own donkey, brought him to an inn, and took care of him. The next day he gave the innkeeper two silver coins, about two days' wages. Look after him, he said. When I return, I will pay you back for any extra expense.

Jesus asked, which of these three was a neighbor to the man who fell into the hands of robbers? The expert in the law could not even say the word Samaritan. He said, the one who had mercy on him. Jesus told him, go and do likewise.

Why does this matter? Jesus turned the question around. The man asked, who is my neighbor? Who do I have to love? Jesus answered, be a neighbor, to anyone in need. Many early Christian writers also saw Jesus himself as the Good Samaritan, who came to wounded humanity, bound up our wounds, and paid the cost.

What does this mean for us today? It is easy to pass by on the other side. Love is practical. It stops, it touches, it costs time and money. Our neighbor is anyone God puts in our path who needs mercy, even someone we have been taught to avoid."""
L["lazarus"] = """In the village of Bethany, about two miles from Jerusalem, lived a family Jesus loved: Lazarus and his sisters Martha and Mary. Jesus often stayed with them.

One day the sisters sent word to Jesus. Lord, the one you love is sick. But Jesus waited two more days where he was. He said, this sickness will not end in death. It is for God's glory. Then he told his disciples, our friend Lazarus has fallen asleep, but I am going to wake him up. When they misunderstood, he said plainly, Lazarus is dead.

By the time Jesus arrived, Lazarus had been in the tomb for four days. Many people had come from Jerusalem to comfort the sisters. Martha went out to meet Jesus. Lord, if you had been here, my brother would not have died. Jesus told her, your brother will rise again. I am the resurrection and the life. Whoever believes in me will live, even though he dies. Do you believe this? Martha said, yes, Lord. I believe you are the Christ, the Son of God.

Then Mary came and fell at his feet, weeping, and said the same thing. Lord, if you had been here. When Jesus saw her weeping, and the people with her weeping, he was deeply moved and troubled. He asked, where have you laid him? They said, come and see. And then come the shortest words in the Bible: Jesus wept. The people said, see how he loved him!

The tomb was a cave with a stone across the entrance. Jesus said, take away the stone. Martha said, Lord, by this time there is a bad smell. He has been there four days. Jesus said, did I not tell you that if you believe, you will see the glory of God?

They took away the stone. Jesus looked up and thanked the Father. Then he called in a loud voice, Lazarus, come out! The dead man came out, his hands and feet wrapped with strips of linen and a cloth around his face. Jesus said, take off the grave clothes and let him go.

Why does this matter? This was the greatest of Jesus' signs in John's Gospel. Some Jewish beliefs held that the soul stayed near the body for three days, so four days meant Lazarus was beyond all hope. Jesus showed that he has power over death itself. It pointed ahead to his own resurrection a short time later.

What happened after? Many people believed in Jesus. But the religious leaders decided he must die, and they even plotted to kill Lazarus too.

What does this mean for us today? Jesus is not distant from our grief. He weeps with us, even though he knows how the story ends. He is the resurrection and the life. Death does not get the final word for those who belong to him."""
L["temple-cleansing"] = """Jesus had just entered Jerusalem on Palm Sunday, with crowds waving branches and shouting Hosanna. It was the week of Passover, and the city was packed with pilgrims from all over the world.

Jesus went into the Temple. The outer area, called the Court of the Gentiles, was the only part of the Temple where non-Jews were allowed to pray. But it had been turned into a busy market. Pilgrims coming from far away needed animals for sacrifice, so merchants sold cattle, sheep and doves there. Temple taxes could only be paid with a special coin, so money changers sat at tables swapping coins, often charging high fees. The noise of animals, bargaining, and the clink of coins filled the space.

Jesus drove out all who were buying and selling there. He overturned the tables of the money changers and the benches of those selling doves. John says he made a whip out of cords and drove out the sheep and cattle, scattering the coins. Mark adds that he would not let anyone carry merchandise through the Temple courts.

Then he taught them, quoting the prophets. Is it not written, my house will be called a house of prayer for all nations? But you have made it a den of robbers.

The blind and the lame came to him there in the Temple, and he healed them. Children were shouting, Hosanna to the Son of David. The chief priests were indignant, but Jesus quoted the Psalms: from the lips of children and infants you have ordained praise.

Why does this matter? Jesus was showing that he had authority over the Temple, God's own house. The phrase den of robbers comes from Jeremiah, who warned people that going through the motions of worship would not protect them if their hearts were far from God. And the house of prayer for all nations was being crowded out, so the very people God wanted to welcome had no place to pray.

What happened after? This act made the religious leaders even more determined to get rid of Jesus. Within a few days he was arrested. John's Gospel records that Jesus said, destroy this temple, and I will raise it again in three days. He was speaking about his own body.

What does this mean for us today? Jesus cares about how we worship. It is easy for prayer to get crowded out by busyness, money, or habits that keep others away. If our bodies are temples of the Holy Spirit, Jesus wants to clear out what doesn't belong. And our churches should be places of prayer where everyone is welcome."""
L["widows-mite"] = """It was the last week of Jesus' life. He was teaching every day in the Temple in Jerusalem. He had just warned the people about teachers of the law who liked to walk around in long robes, be greeted with respect, and have the best seats, but who devoured widows' houses and made long prayers for show.

Then Jesus sat down opposite the place where the offerings were put and watched the crowd putting money into the Temple treasury. In the Court of the Women there were thirteen collection boxes shaped like trumpets. Coins made a noise as they rattled down. Many rich people threw in large amounts.

Then a poor widow came and put in two very small copper coins, worth only a fraction of a penny. The Greek word is lepton, the smallest coin in use. In older English Bibles it is called a mite. Two of them together would barely buy anything.

Widows in that time were often very poor and had no one to provide for them. The Bible repeatedly commands God's people to care for widows and orphans.

Jesus called his disciples over. Truly I tell you, this poor widow has put more into the treasury than all the others. They all gave out of their wealth. But she, out of her poverty, put in everything, all she had to live on.

Why does this matter? Jesus measures giving differently than we do. The rich gave a lot, but it cost them little. The widow gave very little, but it cost her everything. God looks at the heart and at the sacrifice, not at the amount. She trusted God completely with her daily needs.

Some Bible teachers also notice where this story sits. Right before it, Jesus condemned leaders who devour widows' houses. So it may also be a sad picture of a poor woman giving everything to a Temple system that was failing her. Right after it, Jesus predicts that this very Temple would be destroyed. Either way, Jesus saw her. Everyone else saw the rich donors. Jesus noticed the one person no one else noticed.

What does this mean for us today? God sees the small, quiet things done in faith. No gift is too small if it is given with love and trust. And generosity is not about how much we give, but how much we hold back. Jesus also invites us to notice the people others overlook, and to make sure the poor are cared for, not taken advantage of."""
L["carrying-cross"] = """After Jesus was arrested, beaten, and mocked, the Roman governor Pontius Pilate handed him over to be crucified, even though he had found no basis for any charge against him.

Crucifixion was the cruelest punishment the Romans had. It was meant to be slow, painful, and shameful, and it was done in public as a warning. The condemned man usually had to carry the crossbeam of his own cross to the place of execution. Jesus had already been whipped with a Roman scourge, which tore the skin. He had not slept, and he had lost a lot of blood.

John says that Jesus went out carrying his own cross to the place called the Place of the Skull, which in Aramaic is Golgotha. It was outside the city walls, beside a road where many people would pass.

At some point Jesus was too weak to go on. The soldiers grabbed a man named Simon from Cyrene, a city in North Africa, who was coming in from the country. They put the cross on him and made him carry it behind Jesus. Mark mentions that Simon was the father of Alexander and Rufus, names that the early Christians reading his Gospel apparently knew. Tradition has said Simon's family became believers.

A large crowd followed, including women who mourned and wailed for him. Jesus turned and said, daughters of Jerusalem, do not weep for me. Weep for yourselves and for your children. Two criminals were also led out with him to be executed.

The Bible doesn't say exactly how many times Jesus fell, but tradition has said three. Christians remember this walk in the Stations of the Cross, and in Jerusalem pilgrims still walk the Way of Sorrows, the Via Dolorosa.

Why does this matter? Jesus was not a helpless victim. He had said, no one takes my life from me. I lay it down of my own accord. The cross he carried was the punishment for our sins. Isaiah wrote, surely he took up our pain and bore our suffering. He was pierced for our transgressions.

Isaac once carried the wood up Mount Moriah for his own sacrifice, and God provided a ram. Now the Son of God carried the wood for his own sacrifice, and there was no substitute. He was the substitute.

What does this mean for us today? Jesus said, whoever wants to be my disciple must deny themselves, take up their cross daily, and follow me. Simon of Cyrene is a picture of every Christian, walking behind Jesus and helping carry the cross. And Jesus does not leave us alone with ours. He walked this road first, and he walks with us."""
Q = {
"magi": ("Seeking God takes effort and persistence. When the wise men found Jesus they gave him their best, and went home by another way.",
 ["What are you willing to give up or travel through to seek Jesus?", "What is your \"best\" that you could offer him?", "How has meeting Jesus changed your direction?"],
 ["Are we seeking Jesus together, or just going through the motions?", "What gifts could we offer God as a family?", "Where has following Jesus taken us \"by another way\"?"]),
"flight-egypt": ("Jesus understands being uprooted, afraid and far from home. Faithfulness often means quiet, immediate obedience to protect those God has given us.",
 ["Have you ever had to leave something familiar behind? How did God carry you?", "Joseph acted immediately. Is there something you've been slow to do?", "How can you show compassion to people who have had to flee their homes?"],
 ["How do we protect our family from harm, physical and spiritual?", "When have we had to start over somewhere new?", "Who around us is far from home and could use our welcome?"]),
"temptation": ("Temptation often comes when we're tired, hungry or alone, and it can sound reasonable. Jesus fought it with God's word and kept his worship for God alone.",
 ["When are you most vulnerable to temptation?", "What \"shortcut\" are you tempted to take?", "Is there a Bible verse you could memorize to fight a specific temptation?"],
 ["When are we most likely to argue or give in to temptation: tired, hungry, stressed?", "Which shortcuts tempt our family: money, comfort, image?", "How can we help each other stand firm?"]),
"nazareth-synagogue": ("Sometimes it's hardest to see God at work in the familiar. Jesus' mission is still good news for the poor, the hurting and the trapped.",
 ["Who close to you might you be underestimating?", "Which part of Jesus' mission speaks most to you right now?", "How could you bring good news to someone who is poor or hurting?"],
 ["Do we underestimate how God could work through each other?", "Which part of Jesus' mission could we join in as a family?", "Who near us is trapped or hurting that we could help?"]),
"boat-preaching": ("Jesus often begins with what we already have, then asks us to trust him beyond what makes sense. \"Because you say so\" is still a good prayer.",
 ["What \"boat\" do you have that Jesus could use: a skill, job or home?", "Where is Jesus asking you to try again, even though you're tired?", "What would it look like to say \"because you say so\" this week?"],
 ["What do we have as a family that God could use?", "Where have we given up that we should try again in faith?", "How can we offer our home or work to Jesus?"]),
"leper": ("Jesus is willing. He isn't afraid to come close to what others avoid, and his followers are called to reach out to those kept at a distance.",
 ["What part of your life do you feel ashamed of or keep hidden?", "Can you pray \"Lord, if you are willing\" about it?", "Who in your life feels like an outsider that you could reach out to?"],
 ["Is there anything we keep hidden from each other out of shame?", "How can we make our home a place where no one is untouchable?", "Who is lonely or left out that we could welcome?"]),
"healing-sick": ("We can bring our sick and troubled to Jesus. Healing leads to serving, and even in his busiest seasons Jesus found time alone with the Father.",
 ["Who do you need to bring to Jesus in prayer today?", "Like Peter's mother-in-law, how could you serve after God helps you?", "Where can you find a quiet place to pray, even on busy days?"],
 ["Who are we praying for that is sick or troubled?", "How can we serve together as a response to God's goodness?", "How can we protect quiet prayer time in a busy household?"]),
"demoniac-boy": ("We don't need perfect faith to come to Jesus. We can pray: I believe, help my unbelief. Some battles are only won through prayer.",
 ["Where is your faith weakest right now?", "Can you be honest with God about your doubts like this father was?", "What long-standing worry do you need to bring to Jesus again?"],
 ["What worries about our children or family have we carried a long time?", "Can we be honest with each other about our doubts?", "What battle do we need to fight with prayer together?"]),
"good-samaritan": ("It's easy to pass by on the other side. Love stops, touches and costs time and money. Our neighbor is anyone God puts in our path who needs mercy.",
 ["When have you passed by someone who needed help? What stopped you?", "Who is a \"Samaritan\" to you: someone you've been taught to avoid?", "What could you do this week to be a neighbor?"],
 ["Who has God put in our path that needs mercy right now?", "Are there people we avoid as a family that Jesus would have us love?", "What could we give of our time or money together to help someone?"]),
"lazarus": ("Jesus isn't distant from our grief. He weeps with us, even though he knows how the story ends. Death doesn't get the final word.",
 ["Have you ever felt like Jesus came \"too late\"?", "What does it mean to you that Jesus wept?", "How does \"I am the resurrection and the life\" change how you face loss?"],
 ["Who have we lost, and how do we grieve together?", "When one of us is sad, do we weep with them or hurry them along?", "How does our hope in the resurrection shape our family?"]),
"temple-cleansing": ("Jesus cares about how we worship. If we are temples of the Holy Spirit, he wants to clear out what doesn't belong.",
 ["What crowds out prayer in your life?", "If Jesus walked into your heart today, what tables would he overturn?", "How could you make more room for real prayer?"],
 ["What crowds out prayer in our home?", "Is our faith community a place where everyone feels welcome?", "What could we clear out to make room for God?"]),
"widows-mite": ("God sees the small, quiet things done in faith. Generosity isn't about how much we give, but how much we hold back.",
 ["Is there an area where you are giving out of leftovers rather than trust?", "What small thing could you give to God this week?", "Who do you overlook that Jesus would notice?"],
 ["How do we decide what to give as a family?", "Do we give out of leftovers or out of trust?", "Who are the widows or overlooked people near us we could care for?"]),
"carrying-cross": ("Jesus carried what we could not. Like Simon of Cyrene, we walk behind Jesus, and he doesn't leave us alone with our cross.",
 ["What cross are you carrying right now?", "Who has been a Simon for you, helping carry your load?", "Whose cross could you help carry this week?"],
 ["What burden is one of us carrying that the other could help with?", "How do we help each other follow Jesus when it's hard?", "Who outside our home needs us to help carry their cross?"]),
}
