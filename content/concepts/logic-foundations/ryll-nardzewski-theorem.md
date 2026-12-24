---
title: 릴–나르제프스키 정리
title_en: Ryll-Nardzewski theorem
aliases: [릴-나르제프스키 정리, 엥겔러–릴–나르제프스키–스베노니우스 정리, 가산 범주성의 판정, Ryll-Nardzewski theorem, Engeler–Ryll-Nardzewski–Svenonius theorem, characterization of countably categorical theories]
kind: theorem
field: logic-foundations
msc: ["03C35", "03C15"]
level: undergrad
summary: 모든 문장을 가르고 무한 모형을 갖는 이론이 가산 범주적인 것은 길이마다 타입이 유한 개인 것과 같다. 이것은 모든 타입이 고립되는 것, 길이마다 논리식이 이론에서의 동치를 빼면 유한 개인 것, 어떤 가산 무한 모형의 자기동형사상이 길이마다 열을 유한 가지로만 나누는 것과도 같다. 이론의 말만으로 가산 모형이 하나뿐인지를 판정한다.
requires: [type-of-a-tuple, isolated-type, omitting-types-theorem, atomic-model, countably-categorical-theory, first-order-language, structure-for-a-language, satisfaction-depends-on-free-variables, formula-with-parameters, theory-and-elementary-equivalence, theories-that-decide-every-sentence, downward-lowenheim-skolem-theorem, quantifier-elimination, quantifier-elimination-criterion, isomorphic-structures, tarski-vaught-test, equivalence-relation, equivalence-class, countably-infinite-set, finite-set, subset-of-finite-set, image-of-finite-set, number-of-functions, sentences-about-size, dense-linear-order-without-endpoints, orders-and-graphs-as-structures, order-preserving-map, nonstandard-model-of-arithmetic]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Countable models 장, Countable categoricity 절, 정리와 증명, Proposition prop_ERNS_equivalents, Exercise ex_oligomorphic, countable.tex:317–366, 384–388; Small theories 절의 Exercise (Vaught), countable.tex:613–622"
    checked: original
    note: "출처는 정리에 Engeler, Ryll-Nardzewsky, Svenonius 의 이름을 함께 붙이고, 매개변수의 집합 A 위에서 가산 범주적인 것과 유한 개의 변수로 된 타입이 모두 고립되는 것이 같다고 진술한다. Proposition prop_ERNS_equivalents 가 나머지 조건을 다룬다. 출처의 자기동형에 관한 조건은 포화된 모형에 대한 것이고, 가산 모형에 대한 꼴은 Exercise ex_oligomorphic 에 있다. (1)의 (마)는 가산 무한 모형 하나에서만 요구하는 꼴이다. 384–388행의 연습문제는 열의 길이마다 타입을 유한 개만 실현하는 모형이 있으면 가산 범주적임을 보이라는 것이고, (마)⇒(다)의 증명에서 모형 하나가 실현하는 타입이 이론의 타입 전부임을 보이는 부분과 같은 내용이다. (1)의 (가)와 (나) 사이의 증명은 출처와 같은 길이다. 613–622행의 연습문제는 완전한 이론의 가산 모형이 정확히 둘일 수 없음을 보이라는 것이고, 가산 모형의 개수를 묻는 둘째 확인 질문과 이어진다. 그 질문의 답은 적어도 둘이라는 것까지만 말한다."
  - ref: cameron-random-graph
    loc: "1.5 Homogeneity and categoricity 절, Theorem 4, p.9"
    checked: original
    note: "출처는 구조 하나에 대해, 그 구조가 ℵ0-categorical 인 것과 n마다 그 구조에서 실현되는 n-type 이 유한 개인 것과 자기동형군이 n마다 n개짜리 열을 유한 개의 궤도로 나누는 것이 같다고 증명 없이 진술하고, 정리를 Engeler, Ryll-Nardzewski, Svenonius 에게 돌린다. (3)이 첫째와 셋째 조건 사이의 것이다. 출처는 이어서 라도 그래프가 셋째 조건을 만족하는 까닭을 적는다. 예시 '라도 그래프와 그 밖의 유한한 관계의 언어'에 같은 대상이 나온다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
언어는 [[first-order-language|1차 언어]]의 것이고, 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이며, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. $n$-논리식은 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 이론과 $\operatorname{Th}(\mathfrak{M})$은 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이며, "모든 문장을 가른다"는 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 것이다. $n$-타입과 $\operatorname{Tp}_n(T)$는 [[type-of-a-tuple|타입]]의 것이고, $T$에서 고립된다는 말은 [[isolated-type|고립된 타입]], 원자 모형은 [[atomic-model|원자 모형]], 가산 범주적은 [[countably-categorical-theory|가산 범주적 이론과 보트의 판정]]의 것이다. $T$에서 동치와 양화사 제거는 [[quantifier-elimination|양화사 제거]]의 것이고, 자기동형사상은 [[tarski-vaught-test|타르스키–보트 판정]]의 것이다. 가산과 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이고, 유한집합과 무한집합은 [[finite-set|유한집합]]의 것이며, $D^{\{1, \dots, n\}}$은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. 아래에서 $L$은 언어, $T$는 $L$-이론이고, 논리식은 $L$-논리식, 구조는 $L$-구조이며, $n$은 $0$ 이상인 정수이다.

**자기동형으로 옮겨지는 열.** $\mathfrak{M}$이 정의역이 $D$인 구조라 하자. $D$의 원소의 길이 $n$인 열 $\vec{a}$, $\vec{b}$에 대하여 $H \circ \vec{a} = \vec{b}$인 $\mathfrak{M}$의 자기동형사상 $H$가 있을 때 $\vec{a}$가 $\vec{b}$로 옮겨진다고 하자. 이것은 $D^{\{1, \dots, n\}}$ 위의 [[equivalence-relation|동치관계]]이다. 그 [[equivalence-class|동치류]] 전체의 집합을 이 항목에서 $\operatorname{AutCl}_n(\mathfrak{M})$으로 쓴다.

다음이 성립한다.

1. (판정) $T$가 모든 문장을 가르고 정의역이 무한집합인 모형을 갖는다고 하자. 그러면 $T$의 모형의 정의역은 모두 무한집합이고, 다음은 서로 동치이다.
   - (가) $T$는 가산 범주적이다.
   - (나) 모든 $n \ge 0$에서 $T$의 모든 $n$-타입이 $T$에서 고립된다.
   - (다) 모든 $n \ge 0$에서 $\operatorname{Tp}_n(T)$는 유한집합이다.
   - (라) 모든 $n \ge 0$에 대하여, $n$-논리식의 유한 열로서 모든 $n$-논리식이 그 가운데 어느 하나와 $T$에서 동치인 것이 있다.
   - (마) 정의역이 가산 무한인 $T$의 모형 $\mathfrak{M}$으로서 모든 $n \ge 0$에서 $\operatorname{AutCl}_n(\mathfrak{M})$이 유한집합인 것이 있다.
2. (가산 범주적인 이론의 모형) (1)의 가정 아래 $T$가 가산 범주적이면 $T$의 모든 모형은 원자 모형이고 모든 $n$에서 $T$의 모든 $n$-타입을 실현한다. 정의역이 가산인 $T$의 모형 $\mathfrak{M}$에서는 타입이 같은 두 열이 서로 옮겨지고, $\operatorname{AutCl}_n(\mathfrak{M})$의 원소의 개수는 $\operatorname{Tp}_n(T)$의 원소의 개수와 같다.
3. (구조 하나의 판정) $\mathfrak{M}$의 정의역이 가산 무한이라 하자. $\operatorname{Th}(\mathfrak{M})$이 가산 범주적인 것은 정확히 모든 $n \ge 0$에서 $\operatorname{AutCl}_n(\mathfrak{M})$이 유한집합일 때이다.
4. (관계 기호가 유한 개인 언어) $L$이 유한집합이고 함수 기호를 하나도 갖지 않으며(상수 기호도 갖지 않는다), $T$가 양화사를 제거하고 정의역이 무한집합인 모형을 가지면, $T$는 모든 문장을 가르고 가산 범주적이다.
5. (가르지 않는 이론과 유한한 모형)
   - (i) $L = \emptyset$이면 $\emptyset$-이론 $\emptyset$은 가산 범주적이지만 $\operatorname{Tp}_0(\emptyset)$은 무한집합이다.
   - (ii) $L = \emptyset$이고 $\mathfrak{M}$이 정의역이 원소를 $1$개 갖는 구조이면, $\operatorname{Th}(\mathfrak{M})$은 모든 문장을 가르고 모든 $n$에서 $\operatorname{Tp}_n(\operatorname{Th}(\mathfrak{M}))$이 유한집합이지만 가산 범주적이 아니다.
:::

:::english
Let $L$ be a language, $T$ an $L$-theory and $n \ge 0$ an integer. Formulas are $L$-formulas and structures are $L$-structures.

**Sequences carried by automorphisms.** Let $\mathfrak{M}$ be a structure with domain $D$. For sequences $\vec{a}$, $\vec{b}$ of length $n$ in $D$, say that $\vec{a}$ is carried to $\vec{b}$ if there is an automorphism $H$ of $\mathfrak{M}$ with $H \circ \vec{a} = \vec{b}$. This is an equivalence relation on $D^{\{1, \dots, n\}}$. In this entry $\operatorname{AutCl}_n(\mathfrak{M})$ denotes the set of its equivalence classes.

The following hold.

1. (Criterion) Suppose that $T$ decides every sentence and has a model with infinite domain. Then all models of $T$ have infinite domain, and the following are equivalent.
   - (a) $T$ is countably categorical.
   - (b) For all $n \ge 0$ every $n$-type of $T$ is isolated in $T$.
   - (c) For all $n \ge 0$ the set $\operatorname{Tp}_n(T)$ is finite.
   - (d) For all $n \ge 0$ there is a finite sequence of $n$-formulas such that every $n$-formula is equivalent in $T$ to one of them.
   - (e) $T$ has a model $\mathfrak{M}$ with countably infinite domain such that $\operatorname{AutCl}_n(\mathfrak{M})$ is finite for all $n \ge 0$.
2. (Models of a countably categorical theory) Under the assumption of (1), if $T$ is countably categorical, then every model of $T$ is an atomic model and realizes all $n$-types of $T$ for all $n$. In a model $\mathfrak{M}$ of $T$ with countable domain, any two sequences of the same type are carried to each other, and $\operatorname{AutCl}_n(\mathfrak{M})$ has as many elements as $\operatorname{Tp}_n(T)$.
3. (Criterion for a single structure) Let the domain of $\mathfrak{M}$ be countably infinite. Then $\operatorname{Th}(\mathfrak{M})$ is countably categorical if and only if $\operatorname{AutCl}_n(\mathfrak{M})$ is finite for all $n \ge 0$.
4. (Languages with finitely many relation symbols) If $L$ is finite and has no function symbols (in particular no constant symbols), and $T$ has quantifier elimination and a model with infinite domain, then $T$ decides every sentence and is countably categorical.
5. (Theories that do not decide every sentence, and finite models)
   - (i) For $L = \emptyset$, the $\emptyset$-theory $\emptyset$ is countably categorical but $\operatorname{Tp}_0(\emptyset)$ is infinite.
   - (ii) For $L = \emptyset$ and a structure $\mathfrak{M}$ whose domain has $1$ element, $\operatorname{Th}(\mathfrak{M})$ decides every sentence and $\operatorname{Tp}_n(\operatorname{Th}(\mathfrak{M}))$ is finite for all $n$, but $\operatorname{Th}(\mathfrak{M})$ is not countably categorical.
:::

## 직관

가산 범주성은 모형들 사이의 동형에 관한 말이고, 확인하려면 모든 가산 무한 모형을 견주어야 합니다. 이 정리는 그것을 이론 안에서 세는 문제로 바꿉니다. 원소 $n$개를 늘어놓은 열을 1차 논리의 말로 구별하는 방법이 $n$마다 유한 가지뿐이면 가산 모형은 하나뿐이고, 어떤 $n$에서 무한히 많으면 하나가 아닙니다.

두 방향의 까닭은 앞의 두 정리에 있습니다. 타입이 $n$마다 유한 개이면 모두 고립되고, 그러면 모든 모형이 원자 모형이라 가산인 것은 하나뿐입니다. 어떤 $n$에서 타입이 무한히 많으면 고립되지 않는 타입이 있고, 그것을 실현하는 가산 모형과 생략하는 가산 모형은 동형일 수 없습니다.

(마)는 대칭에 관한 조건입니다. 구조의 자기동형사상이 아주 많아서, 원소를 $n$개 늘어놓는 방법이 대칭으로 옮겨지는 것을 하나로 보면 유한 가지뿐이라는 뜻입니다.

## 증명

:::idea
(1)에서 (나), (다), (라)는 $n$마다 고립된 타입의 (4)이다. (가)에서 (나)로는 타입 생략 정리, (나)에서 (가)와 (마)로는 가산 원자 모형이 하나뿐이라는 정리를 쓴다. (마)에서 (다)로 돌아올 때는 모형 하나가 실현하는 타입이 유한 개이면 그것이 이론의 타입 전부임을 보인다.
:::

:::hint
고립되지 않는 타입이 하나라도 있으면 $T$의 가산 모형에 대해 무엇을 말할 수 있는가?
:::

:::hint
자기동형사상으로 옮겨지는 두 열의 타입은 어떠한가? 그러면 (마)의 모형 $\mathfrak{M}$이 실현하는 $n$-타입은 많아야 몇 개인가?
:::

:::hint
$\mathfrak{M}$이 실현하는 $n$-타입이 $p_1, \dots, p_k$뿐이고 $p$가 이들과 다른 $T$의 $n$-타입이라 하자. $p$의 원소이면서 어느 $p_i$의 원소도 아닌 논리식 하나를 찾으면, 그 논리식을 만족시키는 열이 $\mathfrak{M}$에 있는가?
:::

:::proof
옮겨진다는 관계가 동치관계인 것은 항등함수, 자기동형사상의 역함수, 두 자기동형사상의 합성이 자기동형사상이기 때문이다([[isomorphic-structures|구조의 동형]]의 (1)).

**(1)** $T$의 모형 가운데 정의역이 유한집합인 것이 있으면, 정의역이 무한집합인 모형이 함께 있으므로 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 (6)에 의해 $T$는 모든 문장을 가르지 않는다. 가정과 모순이므로 모형의 정의역은 모두 무한집합이다. 따라서 정의역이 가산인 모형의 정의역은 가산 무한이다. [[downward-lowenheim-skolem-theorem|아래 방향 뢰벤하임–스콜렘 정리]]의 (2)에 의해 그런 모형이 있다. $T$의 모형은 모두 서로 초등 동치이다(모든 문장을 가르는 이론의 (2)).

(나)⇔(다)⇔(라). $n$마다 [[isolated-type|고립된 타입]]의 (4)를 쓴다.

(가)⇒(나). 고립되지 않는 $T$의 $n$-타입이 있다고 하자. 타입은 실현가능하므로 [[omitting-types-theorem|타입 생략 정리]]의 (4)에 의해 정의역이 가산이고 동형이 아닌 두 모형이 있다. 두 정의역은 가산 무한이므로 $T$는 가산 범주적이 아니다.

(나)⇒(가). (나)와 [[atomic-model|원자 모형]]의 (1)의 (ii)에 의해 $T$의 모든 모형이 원자 모형이다. 정의역이 가산 무한인 모형이 있고, 그런 두 모형은 초등 동치인 원자 모형이므로 원자 모형의 (3)에 의해 동형이다.

(나)⇒(마). (다)도 성립한다. $\mathfrak{M}$을 정의역이 가산 무한인 $T$의 모형이라 하자. $\mathfrak{M}$은 원자 모형이므로 원자 모형의 (3)에 의해 타입이 같은 두 열은 서로 옮겨지고, 거꾸로 자기동형사상은 타입을 지키므로([[type-of-a-tuple|타입]]의 (5)) 서로 옮겨지는 두 열은 타입이 같다. 그래서 동치류에 그 원소의 타입을 대응시키는 함수 $\operatorname{AutCl}_n(\mathfrak{M}) \to \operatorname{Tp}_n(T)$가 정해지고 단사이다. $\operatorname{Tp}_n(T)$가 유한집합이므로 $\operatorname{AutCl}_n(\mathfrak{M})$도 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)).

(마)⇒(다). $\mathfrak{M}$이 (마)의 모형이고 $n$이 주어졌다고 하자. 서로 옮겨지는 두 열은 타입이 같으므로 $\mathfrak{M}$이 실현하는 $n$-타입 전체의 집합 $R$은 $\operatorname{AutCl}_n(\mathfrak{M})$ 위의 함수의 상이고, 유한집합이다([[image-of-finite-set|유한집합의 상]]의 1). $\mathfrak{M}$의 정의역은 공집합이 아니므로 $R \ne \emptyset$이고, $R = \{p_1, \dots, p_k\}$, $k \ge 1$로 쓸 수 있다. $R$의 원소가 아닌 $p \in \operatorname{Tp}_n(T)$가 있다고 하자. 타입의 (4)에 의해 $A \in p$이고 모든 $i$에서 $\neg A \in p_i$인 $n$-논리식 $A$가 있다. $\{A\}$는 $T$에서 실현가능하므로 타입의 (8)의 (ii)에 의해 $\mathfrak{M}$의 어떤 열이 $A$를 만족시킨다. 그 열의 타입은 어떤 $p_i$인데 $A$와 $\neg A$를 모두 원소로 가지므로 모순이다. 따라서 $\operatorname{Tp}_n(T) = R$이고 유한집합이다.

**(2)** (나)가 성립하므로 $T$의 모든 모형은 원자 모형이고, 고립된 타입의 (2)의 (ii)에 의해 $T$의 모든 $n$-타입을 실현한다. 정의역이 가산인 모형에서는 (나)⇒(마)의 증명의 단사 $\operatorname{AutCl}_n(\mathfrak{M}) \to \operatorname{Tp}_n(T)$가 있고, 모든 $n$-타입이 실현되므로 이것은 전사이다.

**(3)** $T = \operatorname{Th}(\mathfrak{M})$은 모든 문장을 가르고(모든 문장을 가르는 이론의 (5)) 정의역이 무한집합인 모형 $\mathfrak{M}$을 갖는다. $\operatorname{AutCl}_n(\mathfrak{M})$이 모두 유한집합이면 (1)의 (마)가 성립한다. 거꾸로 $T$가 가산 범주적이면 (1)의 (다)와 (2)에 의해 $\operatorname{AutCl}_n(\mathfrak{M})$은 유한집합이다.

**(4)** $L$에 상수 기호가 없으므로 [[quantifier-elimination|양화사 제거]]의 (6)의 (ii)에 의해 $T$는 모든 문장을 가른다. (1)의 (다)를 보인다. 원자 논리식인 $n$-논리식 전체의 집합 $\mathcal{A}_n$은 [[quantifier-elimination-criterion|양화사 제거의 판정]]의 (4)의 (i)에 의해 유한집합이다. $p \in \operatorname{Tp}_n(T)$에 $p \cap \mathcal{A}_n$을 대응시키는 함수는 양화사 제거의 (4)에 의해 단사이고, 그 값은 유한집합 $\mathscr{P}(\mathcal{A}_n)$의 원소이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)). 그래서 $\operatorname{Tp}_n(T)$는 유한집합이다.

**(5)** (i) 가산 범주적인 것은 [[countably-categorical-theory|가산 범주적 이론과 보트의 판정]]의 (2)이다. $k$가 자연수이고 $\mathfrak{M}_k$가 정의역이 $\{1, \dots, k\}$인 $\emptyset$-구조이면 문장 $A_{=k}$([[sentences-about-size|크기를 말하는 문장]])는 $\mathfrak{M}_1, \mathfrak{M}_2, \dots$ 가운데 $\mathfrak{M}_k$에서만 참이다. 그래서 $\operatorname{Th}(\mathfrak{M}_k)$는 $k$마다 다르고, 이들은 모두 $\operatorname{Tp}_0(\emptyset)$의 원소이다.

(ii) $\operatorname{Th}(\mathfrak{M})$은 모든 문장을 가르고, 그 모형의 정의역은 모두 원소를 $1$개 가지므로([[theory-and-elementary-equivalence|이론과 초등 동치]]의 (6)의 (i)) 정의역이 가산 무한인 모형이 없다. 그 모형은 모두 $\mathfrak{M}$과 동형이고 $\mathfrak{M}$의 정의역의 원소의 길이 $n$인 열은 하나뿐이므로 $n$-타입은 하나이다.
:::

## 예시와 반례

:::example[조밀 순서에서 열을 늘어놓는 방법의 수]
$T_{\mathrm{dlo}}$([[dense-linear-order-without-endpoints|끝점 없는 조밀 순서]])는 가산 범주적이므로 (2)에 의해 $\operatorname{AutCl}_n$과 $\operatorname{Tp}_n$의 원소의 개수가 같습니다. 이 수는 열의 성분이 놓이는 순서의 가짓수이고, $n = 0, 1, 2, 3, 4$에서 차례로 $1, 1, 3, 13, 75$입니다. 예컨대 $n = 2$이면 $(\mathbb{Q}, \le)$의 두 원소의 열은 앞이 작은 것, 같은 것, 앞이 큰 것의 셋으로만 나뉘고, 같은 무리의 열은 자기동형사상으로 서로 옮겨집니다.
:::

:::counterexample[원소 하나는 모두 옮겨지지만 가산 범주적이 아닌 순서]
$(\mathbb{Z}, \le)$를 $L_<$-구조로 본 것을 $\mathfrak{Z}$라 합시다. $c$를 더하는 함수가 자기동형사상이므로 모든 원소가 서로 옮겨지고 $\operatorname{AutCl}_1(\mathfrak{Z})$의 원소는 하나입니다. 그런데 $\operatorname{AutCl}_2(\mathfrak{Z})$는 무한집합입니다. 자기동형사상은 [[order-preserving-map|순서동형사상]]이고([[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 (3)) 두 원소 사이에 있는 원소의 개수를 지키는데, $0$과 $d$ 사이에는 $d \ge 1$일 때 원소가 $d - 1$개 있습니다. 그래서 $\langle 0, 1 \rangle, \langle 0, 2 \rangle, \langle 0, 3 \rangle, \dots$은 어느 둘도 서로 옮겨지지 않습니다. (3)에 의해 $\operatorname{Th}(\mathfrak{Z})$는 가산 범주적이 아닙니다. (1)의 조건은 $n = 1$에서만 확인해서는 안 됩니다.
:::

:::counterexample[산술의 이론]
$\operatorname{Th}(\mathfrak{N})$이 가산 범주적이 아니라는 것은 [[countably-categorical-theory|가산 범주적 이론과 보트의 판정]]의 (5)에서 보았습니다. (3)을 쓰면 비표준 모형을 만들지 않고도 알 수 있습니다. $\mathfrak{N}$의 자기동형사상은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 숫자항의 값을 모두 고정하므로 항등함수뿐이고, $\operatorname{AutCl}_1(\mathfrak{N})$은 원소 하나짜리 동치류가 무한히 많은 집합입니다.
:::

:::example[라도 그래프와 그 밖의 유한한 관계의 언어]
[[atomic-model|원자 모형]]의 예시에서 $\mathfrak{G}_{\mathrm{Ra}}$의 두 열은 같음과 인접이 똑같으면 자기동형사상으로 옮겨진다는 것을 보았습니다. 성분이 $n$개인 열에서 같음과 인접의 꼴은 유한 가지이므로 $\operatorname{AutCl}_n(\mathfrak{G}_{\mathrm{Ra}})$는 유한집합이고, (3)에 의해 $\operatorname{Th}(\mathfrak{G}_{\mathrm{Ra}})$는 가산 범주적입니다. $n = 2$이면 같은 것, 인접하는 것, 다르고 인접하지 않는 것의 세 가지입니다. (4)는 이런 논법을 관계 기호가 유한 개이고 양화사를 제거하는 이론 전체에 대해 적은 것입니다.
:::

## 확인 질문

:::check[(4)에서 $L$이 유한집합이라는 가정은 어디에 쓰이는가?]
원자 논리식인 $n$-논리식이 유한 개라는 데 쓰입니다. $1$자리 관계 기호가 무한히 많으면 원자 논리식인 $1$-논리식이 무한히 많고, $1$-타입이 무한히 많을 수도 있습니다. 자리수가 $1$ 이상인 함수 기호가 하나만 있어도 $x_1$로 만드는 항이 무한히 많아 같은 일이 생길 수 있습니다. [[quantifier-elimination-criterion|양화사 제거의 판정]]의 다음 수의 이론 $T_{\mathrm{suc}}$가 그렇습니다. 언어에 함수 기호 하나뿐이고 양화사를 제거하지만, "$x_2$는 $x_1$의 $k$번째 다음 수이다"가 $k$마다 다른 $2$-타입에 들어갑니다.
:::

:::check[$T$가 (1)의 가정을 만족하고 가산 범주적이 아니면, 동형이 아닌 가산 모형은 적어도 몇 개인가?]
(1)의 증명은 적어도 둘이 있다는 것을 보입니다. 고립되지 않는 타입을 실현하는 것과 생략하는 것입니다. 이 정리는 정확히 몇 개인지는 말하지 않습니다.
:::

:::check[$n = 0$인 경우는 (1)의 (다)에 어떤 조건을 더하는가?]
아무것도 더하지 않습니다. $T$가 만족가능하고 모든 문장을 가르므로 [[type-of-a-tuple|타입]]의 (8)의 (i)에 의해 $\operatorname{Tp}_0(T)$의 원소는 늘 하나입니다. (5)의 (i)은 가르지 않는 이론에서 이 경우가 유한성을 깨뜨리는 예입니다.
:::
