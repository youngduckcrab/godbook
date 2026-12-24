---
title: 순서와 그래프를 구조로 보기
title_en: Orders and graphs as structures
aliases: [순서의 언어, 그래프의 언어, 전순서의 이론, 그래프의 이론, language of orders, language of graphs, theory of linear orders, theory of graphs]
kind: definition
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 두 자리 관계 기호 하나로 된 순서의 언어와 그래프의 언어를 정하고, 전순서와 그래프가 각각 문장 세 개와 두 개의 모형과 같은 것임을 보인다. 구조의 동형은 순서동형, 그래프의 동형과 맞고, 최소 원소, 다음 원소, 거리가 d 이하인 두 꼭짓점, 서로 인접한 k 개의 꼭짓점은 1차 논리식으로 적을 수 있다.
requires: [formula-with-parameters, theories-that-decide-every-sentence, theory-and-elementary-equivalence, first-order-language, term-and-first-order-formula, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, validity-and-entailment-first-order, isomorphic-structures, partial-order, order-preserving-map, properties-of-relations, power-set, finite-set, graph, graph-isomorphism, countable-graph, walk-and-path-in-a-graph, countably-infinite-set, recursion-theorem]
sources:
  - ref: open-logic-project-text
    loc: "Examples of First-Order Theories 절, 엄격한 전순서의 예, content/first-order-logic/models-theories/theories.tex:13–27; Dense Linear Orders 절, Definition, content/model-theory/basics/dlo.tex:12–26; Second-Order logic 절, 그래프가 이어져 있음을 말하는 문장, content/first-order-logic/beyond/second-order-logic.tex:190–198; Expressing Properties of Structures 절, 부분순서의 예, content/first-order-logic/models-theories/expressing-props-of-structures.tex:45–63; Introduction 절, content/first-order-logic/models-theories/introduction.tex:89–91; Expressing Relations in a Structure 절, 자연수의 순서에 관한 연습문제, content/first-order-logic/models-theories/expressing-relations.tex:101–119"
    checked: original
    note: "출처 theories.tex:13–27 은 언어 L_< 에서 엄격한 전순서의 이론을 비반사, 비교 가능, 추이의 세 문장으로 적고, 엄격한 전순서는 모두 이 공리계의 모형이며 거꾸로도 그렇다고 적는다. 이 항목의 T_lin 과 (1)이 그것이다. dlo.tex 의 정의(12–26행)는 끝점 없는 조밀한 전순서의 이론의 처음 세 문장으로 같은 조건을 두는데, 추이성은 x<y → (y<z → x<z) 꼴로 적는다. second-order-logic.tex:190–198 은 그래프가 이어져 있다는 것을 집합에 대한 양화를 쓴 2차 문장으로 적는다. (4)의 (ii)의 δ_d 는 정해진 d 에서 걸음의 길이가 d 이하라는 것만 말한다. expressing-props-of-structures.tex:45–63 은 ≤ 를 관계 기호로 하여 부분순서의 이론을 반사, 반대칭, 추이의 세 문장으로 적는다. introduction.tex:89–91 은 순서 ≤ 와 엄격한 순서 < 가운데 하나가 있으면 다른 하나를 정의할 수 있다고 적는다. 이 항목은 < 쪽을 쓴다. expressing-relations.tex:101–119 의 연습문제는 자연수의 순서에서 {0}, {1}, {2} 와 모든 유한집합이 정의가능함을 보이라고 한다. (4)의 (i)의 논리식으로 말할 수 있는 것의 예이다."
  - ref: zambella-creche-model-theory
    loc: "Preliminaries and notation 장, Structures 절, Example expl_graph1, preliminaries.tex:121–125; Theories and elementarity 장, Logical consequences 절, Example expl_Tgraphs, elementarity.tex:157–165; Some relational structures 장, Dense linear orders 절과 Random graphs 절, relational.tex:21–34, 210–220"
    checked: original
    note: "출처는 순서의 언어를 두 자리 관계 기호 < 하나로, 그래프의 언어를 두 자리 관계 기호 r 하나로 정하고, 그래프의 이론을 ¬r(x,x)와 r(x,y) → r(y,x)로 둔다. relational.tex:210–220 은 이 두 논리식을 만족하는 구조를 graph 라 부르고 변을 M ⊨ r(a,b)인 순서 없는 쌍 {a, b}로 정한다. 이 항목은 거꾸로 이 사이트의 그래프 (V, E)에서 시작해 두 가지가 서로 바뀐다는 것을 (2)에서 증명한다."
  - ref: mathlib4-model-theory
    loc: "Language.graph, SimpleGraph.structure, Theory.simpleGraph, simpleGraphOfStructure, structure_simpleGraphOfStructure, Graph.lean:42–109; linearOrderTheory, Order.lean:145–162"
    checked: original
    note: "출처는 그래프의 언어(42–50행)와 그래프가 주는 구조(55–58행), 비반사와 대칭의 두 문장으로 된 이론(67–69행)을 두고, 그 이론의 모형에서 그래프를 만들며(84–89행) 두 방향이 서로 되돌린다는 것을 보인다(91–109행). (2)와 같은 내용이다. 출처의 순서의 언어는 < 대신 ≤ 를 관계 기호로 쓴다(67–75행)."
  - ref: pikhurko-verbitsky-logical-complexity
    loc: "1.1 Basic notions and examples, 식 (1), p. 3, 식 (4), p. 4"
    checked: original
    note: "출처는 두 꼭짓점의 거리가 n 이하라는 것을 말하는 논리식 ∆_n(x, y)를 사이의 꼭짓점 n − 1 개를 한꺼번에 양화하는 꼴 (1)로 적고, 거리를 반으로 나누는 재귀 (4)로 양화사의 깊이를 줄인다. (4)의 (ii)와 예시 '길이가 2 이하인 걸음의 논리식'이 같은 관계를 다루고, 이 항목은 걸음을 한 칸씩 늘리는 재귀를 쓴다. p. 3 은 꼭짓점의 집합에 대한 양화 없이는 이어져 있다는 성질을 논리식 하나로 말할 수 없다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
언어와 관계 기호 $R^k_n$은 [[first-order-language|1차 언어]]의 것이고, 논리식의 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조, 정의역, 해석과 $\dot{<}$는 [[structure-for-a-language|L-구조]]의 것이고, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 동형사상은 [[isomorphic-structures|구조의 동형]]의 것이다. $n$-논리식, $\mathfrak{M} \models A[\vec{a}]$, $A_\sigma$, 유한 연언은 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 이론은 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이다. 관계의 비반사적, 엄격한 전순서, 엄격한 부분은 [[partial-order|부분순서와 전순서]]의 것이고, 대칭적과 추이적은 [[properties-of-relations|반사적, 대칭적, 추이적 관계]]의 것이며, 순서동형사상은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 것이다. 그래프, 꼭짓점, 변, 인접은 [[graph|그래프]]의 것이고, 가산 그래프는 [[countable-graph|가산 그래프]]의 것이며, 멱집합 $\mathscr{P}$는 [[power-set|멱집합]]의 것이다.

**순서의 언어.** 두 자리 관계 기호 $\dot{<} = R^2_1$ 하나로 된 언어 $L_< = \{\dot{<}\}$를 **순서의 언어**라 한다. $L_<$-문장 세 개의 집합
$$
\begin{aligned}
T_{\mathrm{lin}} = \{\ &\forall x_1\, \neg\, x_1 \mathrel{\dot{<}} x_1, \\
&\forall x_1 \forall x_2 \forall x_3 \bigl((x_1 \mathrel{\dot{<}} x_2 \\
&\quad \land\ x_2 \mathrel{\dot{<}} x_3) \to x_1 \mathrel{\dot{<}} x_3\bigr), \\
&\forall x_1 \forall x_2 \bigl((x_1 \mathrel{\dot{<}} x_2 \lor x_2 \mathrel{\dot{<}} x_1) \\
&\quad \lor\ x_1 \doteq x_2\bigr)\ \}
\end{aligned}
$$
를 **전순서의 이론**이라 한다. $D$가 공집합이 아닌 집합이고 $R$이 $D$ 위의 관계일 때, 정의역이 $D$이고 $\dot{<}$의 해석이 $\{\langle a, b \rangle : a, b \in D,\ a R b\}$인 $L_<$-구조를 **$(D, R)$이 주는 $L_<$-구조**라 한다. 전순서집합 $(D, \preceq)$를 $L_<$-구조로 본다고 하면, 그 엄격한 부분 $\prec$로 만든 $(D, \prec)$가 주는 구조를 뜻한다.

**그래프의 언어.** 두 자리 관계 기호 $\tilde{R} = R^2_2$ 하나로 된 언어 $L_{\mathrm{gr}} = \{\tilde{R}\}$를 **그래프의 언어**라 하고, $\tilde{R}\, t_1 t_2$를 $t_1 \mathrel{\tilde{R}} t_2$로 적는다. $L_{\mathrm{gr}}$-문장 두 개의 집합
$$
\begin{aligned}
T_{\mathrm{gr}} = \{\ &\forall x_1\, \neg\, x_1 \mathrel{\tilde{R}} x_1, \\
&\forall x_1 \forall x_2 (x_1 \mathrel{\tilde{R}} x_2 \\
&\quad \to x_2 \mathrel{\tilde{R}} x_1)\ \}
\end{aligned}
$$
를 **그래프의 이론**이라 한다. 공집합이 아닌 집합 $V$와, 모든 원소가 원소를 $2$개 갖는 $E \subseteq \mathscr{P}(V)$에 대하여, 정의역이 $V$이고 $\tilde{R}$의 해석이 $\{\langle u, v \rangle : u, v \in V,\ \{u, v\} \in E\}$인 $L_{\mathrm{gr}}$-구조를 **$(V, E)$가 주는 $L_{\mathrm{gr}}$-구조**라 한다. 그래프와 가산 그래프는 이런 쌍 $(V, E)$ 가운데 $V$가 각각 유한집합, 가산집합인 것이고, 이들을 $L_{\mathrm{gr}}$-구조로 본다고 하면 이 구조를 뜻한다. 거꾸로 $T_{\mathrm{gr}}$의 모형 $\mathfrak{M}$의 정의역이 $V$일 때
$$
\begin{aligned}
E_{\mathfrak{M}} = \{&\{u, v\} : u, v \in V, \\
&\langle u, v \rangle \in \tilde{R}^{\mathfrak{M}}\}
\end{aligned}
$$
으로 두고, $\mathfrak{M}$에서 $u$와 $v$가 **인접한다**는 말을 $\langle u, v \rangle \in \tilde{R}^{\mathfrak{M}}$의 뜻으로 쓴다.

다음이 성립한다.

1. (전순서) $D$가 공집합이 아닌 집합이고 $R$이 $D$ 위의 관계이면, $(D, R)$이 주는 $L_<$-구조가 $T_{\mathrm{lin}}$의 모형인 것은 정확히 $R$이 $D$ 위의 엄격한 전순서일 때이다. 모든 $L_<$-구조는 어떤 $(D, R)$ 하나가 주는 구조이다. 따라서 $T_{\mathrm{lin}}$의 모형은 정확히, 공집합이 아닌 전순서집합을 $L_<$-구조로 본 것이다.
2. (그래프) $V$와 $E$가 위와 같으면 $(V, E)$가 주는 $L_{\mathrm{gr}}$-구조는 $T_{\mathrm{gr}}$의 모형이고, 그 구조의 $E_{\mathfrak{M}}$은 $E$이다. $\mathfrak{M}$이 $T_{\mathrm{gr}}$의 모형이고 정의역이 $V$이면, $E_{\mathfrak{M}} \subseteq \mathscr{P}(V)$이고 그 모든 원소가 원소를 $2$개 가지며 $(V, E_{\mathfrak{M}})$이 주는 구조는 $\mathfrak{M}$이다. 특히 정의역이 유한집합인 $T_{\mathrm{gr}}$의 모형은 정확히 그래프를, 정의역이 가산인 모형은 정확히 가산 그래프를 $L_{\mathrm{gr}}$-구조로 본 것이다.
3. (동형) 공집합이 아닌 두 전순서집합 $(D, \preceq)$, $(D', \preceq')$과 함수 $h : D \to D'$에서, $h$가 두 $L_<$-구조 사이의 동형사상인 것은 정확히 $h$가 순서동형사상일 때이다. $V$, $E$와 $V'$, $E'$이 위와 같고 $h : V \to V'$이 함수이면, $h$가 두 $L_{\mathrm{gr}}$-구조 사이의 동형사상인 것은 정확히 $h$가 전단사이고 모든 $u, v \in V$에서 "$\{u, v\} \in E$인 것은 정확히 $\{h(u), h(v)\} \in E'$일 때"가 성립할 때이다. 두 쌍이 그래프이면 이것은 [[graph-isomorphism|그래프의 동형]]의 동형사상과 같다.
4. (논리식으로 적을 수 있는 것)
   - (i) (순서) $(D, \preceq)$가 공집합이 아닌 전순서집합이고 $\mathfrak{M}$이 이것을 $L_<$-구조로 본 것이라 하자. $a$가 $D$의 최소 원소인 것은 정확히 $\mathfrak{M} \models (\forall x_2\, \neg\, x_2 \mathrel{\dot{<}} x_1)[a]$일 때이다. $a \prec b$이고 $a \prec c \prec b$인 $c \in D$가 없는 것은 정확히
     $$
     \begin{aligned}
     \mathfrak{M} \models \bigl(&x_1 \mathrel{\dot{<}} x_2 \\
     &\land \neg\, \exists x_3 (x_1 \mathrel{\dot{<}} x_3 \\
     &\land\ x_3 \mathrel{\dot{<}} x_2)\bigr)[a, b]
     \end{aligned}
     $$
     일 때이다.
   - (ii) (거리) $L_{\mathrm{gr}}$-논리식 $\delta_d$ ($d \ge 0$인 정수)를 $\delta_0 = (x_1 \doteq x_2)$와
     $$
     \begin{aligned}
     \delta_{d+1} = \bigl(&\delta_d \lor \exists x_3 ((\delta_d)_\sigma \\
     &\land\ x_3 \mathrel{\tilde{R}} x_2)\bigr)
     \end{aligned}
     $$
     로 정한다($2$-논리식인 $L_{\mathrm{gr}}$-논리식 전체의 집합에 [[recursion-theorem|재귀 정리]]를 쓴 것이다). 여기서 $\sigma : \{1, 2\} \to \{1, 2, 3\}$은 $\sigma(1) = 1$, $\sigma(2) = 3$인 함수이다. $\delta_d$는 $2$-논리식이고, $L_{\mathrm{gr}}$-구조 $\mathfrak{M}$과 그 정의역 $V$의 원소 $a$, $b$에서 $\mathfrak{M} \models \delta_d[a, b]$인 것은 정확히 $0 \le l \le d$인 정수 $l$과 $c_0, \dots, c_l \in V$로서 $c_0 = a$, $c_l = b$이고 $1 \le i \le l$인 모든 $i$에서 $\langle c_{i-1}, c_i \rangle \in \tilde{R}^{\mathfrak{M}}$인 것이 있을 때이다. $\mathfrak{M}$이 그래프 $G$를 $L_{\mathrm{gr}}$-구조로 본 것이면 이것은 $G$에 $a$에서 $b$로 가는 길이 $d$ 이하인 [[walk-and-path-in-a-graph|걸음]]이 있다는 것이다.
   - (iii) (서로 인접한 꼭짓점) $k$가 자연수이고, $1 \le i < j \le k$인 정수의 쌍 $(i, j)$ 전체를 한 가지 순서로 늘어놓아 논리식 $x_i \mathrel{\tilde{R}} x_j$들의 유한 연언을 $K_k^\circ$라 하자. $\mathfrak{M}$이 $T_{\mathrm{gr}}$의 모형이면, 문장 $\exists x_1 \cdots \exists x_k K_k^\circ$가 $\mathfrak{M}$에서 참인 것은 정확히 $\mathfrak{M}$의 정의역이, 원소를 $k$개 갖고 서로 다른 두 원소가 모두 인접하는 부분집합을 가질 때이다.
   - (iv) (변이 없음) $\mathfrak{M}$이 $T_{\mathrm{gr}}$의 모형이면, $\mathfrak{M} \models \forall x_1 \forall x_2\, \neg\, x_1 \mathrel{\tilde{R}} x_2$인 것은 정확히 $E_{\mathfrak{M}} = \emptyset$일 때이다.
5. (가르지 않는다) $T_{\mathrm{lin}}$과 $T_{\mathrm{gr}}$는 만족가능하고, 어느 것도 [[theories-that-decide-every-sentence|모든 문장을 가르지]] 않는다.
:::

:::english
**The language of orders.** Let $\dot{<} = R^2_1$ and $L_< = \{\dot{<}\}$, the **language of orders**. The set $T_{\mathrm{lin}}$ of the three $L_<$-sentences expressing that $\dot{<}$ is irreflexive, transitive, and that any two elements are related or equal, is called the **theory of linear orders**. For a nonempty set $D$ and a relation $R$ on $D$, the $L_<$-structure with domain $D$ and $\dot{<}$ interpreted as $\{\langle a, b \rangle : a R b\}$ is the **$L_<$-structure given by $(D, R)$**. A totally ordered set $(D, \preceq)$ is regarded as an $L_<$-structure through its strict part $\prec$.

**The language of graphs.** Let $\tilde{R} = R^2_2$ and $L_{\mathrm{gr}} = \{\tilde{R}\}$, the **language of graphs**; we write $t_1 \mathrel{\tilde{R}} t_2$ for $\tilde{R}\, t_1 t_2$. The set $T_{\mathrm{gr}}$ of the two sentences expressing that $\tilde{R}$ is irreflexive and symmetric is called the **theory of graphs**. For a nonempty set $V$ and $E \subseteq \mathscr{P}(V)$ all of whose elements have $2$ elements, the $L_{\mathrm{gr}}$-structure with domain $V$ and $\tilde{R}$ interpreted as $\{\langle u, v \rangle : \{u, v\} \in E\}$ is the **$L_{\mathrm{gr}}$-structure given by $(V, E)$**. Graphs and countable graphs are such pairs with $V$ finite, respectively countable, and are regarded as $L_{\mathrm{gr}}$-structures in this way. Conversely, for a model $\mathfrak{M}$ of $T_{\mathrm{gr}}$ with domain $V$, put $E_{\mathfrak{M}} = \{\{u, v\} : \langle u, v \rangle \in \tilde{R}^{\mathfrak{M}}\}$, and say that $u$ and $v$ are **adjacent** in $\mathfrak{M}$ if $\langle u, v \rangle \in \tilde{R}^{\mathfrak{M}}$.

The following hold.

1. (Linear orders) The $L_<$-structure given by $(D, R)$ is a model of $T_{\mathrm{lin}}$ if and only if $R$ is a strict total order on $D$. Every $L_<$-structure is given by exactly one $(D, R)$. Hence the models of $T_{\mathrm{lin}}$ are exactly the nonempty totally ordered sets regarded as $L_<$-structures.
2. (Graphs) For $V$, $E$ as above, the $L_{\mathrm{gr}}$-structure given by $(V, E)$ is a model of $T_{\mathrm{gr}}$, and its $E_{\mathfrak{M}}$ is $E$. If $\mathfrak{M}$ is a model of $T_{\mathrm{gr}}$ with domain $V$, then $E_{\mathfrak{M}} \subseteq \mathscr{P}(V)$, all its elements have $2$ elements, and $(V, E_{\mathfrak{M}})$ gives $\mathfrak{M}$. In particular the models of $T_{\mathrm{gr}}$ with finite domain are exactly the graphs, and those with countable domain exactly the countable graphs, regarded as $L_{\mathrm{gr}}$-structures.
3. (Isomorphisms) For nonempty totally ordered sets $(D, \preceq)$, $(D', \preceq')$, a function $h : D \to D'$ is an isomorphism of the $L_<$-structures if and only if it is an order isomorphism. For $V$, $E$ and $V'$, $E'$ as above, $h : V \to V'$ is an isomorphism of the $L_{\mathrm{gr}}$-structures if and only if $h$ is bijective and, for all $u, v \in V$, $\{u, v\} \in E$ if and only if $\{h(u), h(v)\} \in E'$. For graphs this is the same as a graph isomorphism.
4. (What formulas can express)
   - (i) (Orders) Let $\mathfrak{M}$ be a nonempty totally ordered set $(D, \preceq)$ regarded as an $L_<$-structure. Then $a$ is the least element of $D$ if and only if $\mathfrak{M} \models (\forall x_2\, \neg\, x_2 \mathrel{\dot{<}} x_1)[a]$; and $a \prec b$ with no $c \in D$ satisfying $a \prec c \prec b$ if and only if $\mathfrak{M} \models (x_1 \mathrel{\dot{<}} x_2 \land \neg\, \exists x_3 (x_1 \mathrel{\dot{<}} x_3 \land x_3 \mathrel{\dot{<}} x_2))[a, b]$.
   - (ii) (Distance) Define $\delta_0 = (x_1 \doteq x_2)$ and $\delta_{d+1} = (\delta_d \lor \exists x_3 ((\delta_d)_\sigma \land x_3 \mathrel{\tilde{R}} x_2))$, where $\sigma : \{1, 2\} \to \{1, 2, 3\}$, $\sigma(1) = 1$, $\sigma(2) = 3$. Each $\delta_d$ is a $2$-formula, and for an $L_{\mathrm{gr}}$-structure $\mathfrak{M}$ and elements $a$, $b$ of its domain $V$, $\mathfrak{M} \models \delta_d[a, b]$ if and only if there are an integer $0 \le l \le d$ and $c_0, \dots, c_l \in V$ with $c_0 = a$, $c_l = b$ and $\langle c_{i-1}, c_i \rangle \in \tilde{R}^{\mathfrak{M}}$ for $1 \le i \le l$. For a graph $G$ this says that $G$ has a walk of length at most $d$ from $a$ to $b$.
   - (iii) (Pairwise adjacent vertices) For a natural number $k$ let $K_k^\circ$ be the finite conjunction of the formulas $x_i \mathrel{\tilde{R}} x_j$, $1 \le i < j \le k$, listed in some order. For a model $\mathfrak{M}$ of $T_{\mathrm{gr}}$, the sentence $\exists x_1 \cdots \exists x_k K_k^\circ$ is true in $\mathfrak{M}$ if and only if the domain has a subset with $k$ elements any two distinct elements of which are adjacent.
   - (iv) (No edges) For a model $\mathfrak{M}$ of $T_{\mathrm{gr}}$, $\mathfrak{M} \models \forall x_1 \forall x_2\, \neg\, x_1 \mathrel{\tilde{R}} x_2$ if and only if $E_{\mathfrak{M}} = \emptyset$.
5. (Sentences left open) $T_{\mathrm{lin}}$ and $T_{\mathrm{gr}}$ are satisfiable, and neither decides every sentence.
:::

## 직관

순서도 그래프도 "두 원소 사이에 관계가 있는가"만 말하는 대상입니다. 그래서 두 자리 관계 기호 하나면 충분합니다. 순서에서는 "작다"가, 그래프에서는 "인접한다"가 그 관계입니다.

그래프의 변은 순서 없는 쌍 $\{u, v\}$이고 관계의 해석은 순서가 있는 열 $\langle u, v \rangle$의 집합입니다. 변 하나가 열 두 개 $\langle u, v \rangle$, $\langle v, u \rangle$로 적히므로 대칭이 필요하고, 변의 두 끝이 다르므로 비반사가 필요합니다. 거꾸로 이 두 조건이 있으면 관계에서 변을 다시 읽어 낼 수 있습니다.

1차 논리식은 정해진 개수의 원소만 양화할 수 있습니다. 그래서 "거리가 $3$ 이하이다"는 적을 수 있고, $\delta_d$는 $d$마다 다른 논리식입니다. 걸음의 길이에 한계를 두지 않는 "두 꼭짓점이 이어져 있다"는 이런 방법으로 논리식 하나가 되지 않습니다.

## 성질의 증명

:::proof
**(1)** $\mathfrak{M}$이 $(D, R)$이 주는 구조라 하자. $\mathfrak{M} \models (x_1 \mathrel{\dot{<}} x_2)[a, b]$인 것은 정확히 $a R b$일 때이다. [[formula-with-parameters|원소를 넣은 논리식]]의 (4)의 (ii)와 (2)의 (i)에 의해, $T_{\mathrm{lin}}$의 세 문장이 $\mathfrak{M}$에서 참인 것은 차례로 정확히 다음과 같을 때이다. 모든 $a \in D$에서 $a R a$가 아니다. 모든 $a, b, c \in D$에서 $a R b$이고 $b R c$이면 $a R c$이다. 모든 $a, b \in D$에서 $a R b$이거나 $b R a$이거나 $a = b$이다. 앞의 둘은 $R$이 비반사적이고 추이적이라는 것, 곧 엄격한 부분순서라는 것이고, 셋째는 $a \ne b$인 모든 $a$, $b$에서 $a R b$이거나 $b R a$라는 것이다. 이것은 [[partial-order|부분순서와 전순서]]의 엄격한 전순서의 정의이다.

정의역이 $D$인 $L_<$-구조 $\mathfrak{M}$에서 $\dot{<}^{\mathfrak{M}}$은 $D$의 원소의 길이 $2$인 열의 집합이므로, $\mathfrak{M}$을 주는 관계는 $R = \{(a, b) : \langle a, b \rangle \in \dot{<}^{\mathfrak{M}}\}$ 하나뿐이다. $(D, \preceq)$가 전순서집합이면 부분순서와 전순서의 (3)의 (i)에 의해 $\prec$는 엄격한 전순서이고, $R$이 엄격한 전순서이면 같은 항목의 (2)에 의해 $R$은 전순서 $R^+$의 엄격한 부분이다. 그래서 마지막 문장이 성립한다.

**(2)** $\mathfrak{M}$이 $(V, E)$가 주는 구조라 하자. (1)에서와 같이 $T_{\mathrm{gr}}$의 두 문장은 "모든 $v$에서 $\langle v, v \rangle \notin \tilde{R}^{\mathfrak{M}}$"와 "모든 $u$, $v$에서 $\langle u, v \rangle \in \tilde{R}^{\mathfrak{M}}$이면 $\langle v, u \rangle \in \tilde{R}^{\mathfrak{M}}$"를 뜻한다. $\{v, v\}$는 원소가 하나여서([[graph|그래프]]의 (1)의 (i)) $E$의 원소가 아니고, $\{u, v\} = \{v, u\}$이므로 둘 다 성립한다. $E$의 원소는 모두 그래프의 (1)의 (ii)에 의해 $V$의 서로 다른 두 원소 $u$, $v$의 $\{u, v\}$이고, 이것은 $\langle u, v \rangle \in \tilde{R}^{\mathfrak{M}}$이므로 $E_{\mathfrak{M}}$의 원소이다. 거꾸로 $E_{\mathfrak{M}}$의 원소는 정의에 의해 $E$의 원소이다.

$\mathfrak{M}$이 정의역이 $V$인 $T_{\mathrm{gr}}$의 모형이라 하자. $E_{\mathfrak{M}}$의 원소 $\{u, v\}$ ($\langle u, v \rangle \in \tilde{R}^{\mathfrak{M}}$)는 $V$의 부분집합이고, 첫째 문장에 의해 $u \ne v$이므로 원소를 $2$개 갖는다. $u, v \in V$라 하자. $\langle u, v \rangle \in \tilde{R}^{\mathfrak{M}}$이면 $\{u, v\} \in E_{\mathfrak{M}}$이다. 거꾸로 $\{u, v\} \in E_{\mathfrak{M}}$이면 $\{u, v\} = \{u', v'\}$이고 $\langle u', v' \rangle \in \tilde{R}^{\mathfrak{M}}$인 $u'$, $v'$이 있다. $u' \ne v'$이므로 $u = u'$이고 $v = v'$이거나, $u = v'$이고 $v = u'$이고, 뒤의 경우에는 둘째 문장에 의해 $\langle u, v \rangle = \langle v', u' \rangle \in \tilde{R}^{\mathfrak{M}}$이다. 그래서 $(V, E_{\mathfrak{M}})$이 주는 구조는 $\mathfrak{M}$이다. 마지막 문장은 그래프와 [[countable-graph|가산 그래프]]의 정의가 $(V, E)$에 대한 위의 조건에 $V$가 유한집합이거나 가산집합이라는 조건을 더한 것이기 때문이다.

**(3)** 두 언어에는 항 기호가 없고 관계 기호가 하나씩이므로, [[isomorphic-structures|구조의 동형]]의 정의에 의해 $h$가 동형사상인 것은 정확히 $h$가 전단사이고 (b)를 만족할 때이다. $L_<$에서 (b)는 모든 $x, y \in D$에서 $x \prec y$인 것이 정확히 $h(x) \prec' h(y)$일 때라는 것이다. [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (2)에서 (a)와 (c)가 같으므로 이것은 $h$가 순서동형사상이라는 것이다. $L_{\mathrm{gr}}$에서 (b)는 진술의 변에 관한 조건이고, 두 쌍이 그래프이면 그래프의 동형의 정의 그대로이다.

**(4)** (i) 원소를 넣은 논리식의 (2)에 의해 첫째 논리식이 $a$에서 성립하는 것은 정확히 $c \prec a$인 $c \in D$가 없을 때이고, 부분순서와 전순서의 (3)의 (ii)에 의해 정확히 모든 $c \in D$에서 $a \preceq c$일 때이다. 둘째도 같은 (2)를 쓴 것이다.

(ii) $A$가 $2$-논리식이면 원소를 넣은 논리식의 (6)의 (ii)에 의해 $A_\sigma$는 $3$-논리식이고, $\exists x_3 (A_\sigma \land x_3 \mathrel{\tilde{R}} x_2)$와 $A$의 선언은 $2$-논리식이므로 재귀가 뜻이 있다. 나머지는 $d$에 대한 귀납이다. $d = 0$이면 $l = 0$이고 조건은 $a = b$이다. $d$에서 성립한다고 하자. 같은 (6)의 (ii)에 의해 $\mathfrak{M} \models (\delta_d)_\sigma[a, b, c]$인 것은 정확히 $\mathfrak{M} \models \delta_d[a, c]$일 때이다. 그래서 원소를 넣은 논리식의 (2)에 의해 $\mathfrak{M} \models \delta_{d+1}[a, b]$인 것은 정확히 $\mathfrak{M} \models \delta_d[a, b]$이거나, $\mathfrak{M} \models \delta_d[a, c]$이고 $\langle c, b \rangle \in \tilde{R}^{\mathfrak{M}}$인 $c \in V$가 있을 때이다. 앞의 경우에는 귀납 가정이 주는 열이 $l \le d$이다. 뒤의 경우에는 귀납 가정이 주는 $c_0, \dots, c_l$ ($c_l = c$, $l \le d$) 뒤에 $b$를 붙이면 길이가 $l + 1 \le d + 1$인 열이 된다. 거꾸로 $c_0, \dots, c_l$이 $l \le d + 1$인 그런 열이라 하자. $l \le d$이면 귀납 가정에 의해 $\mathfrak{M} \models \delta_d[a, b]$이다. $l = d + 1$이면 $c = c_d$로 두었을 때 $c_0, \dots, c_d$에서 귀납 가정에 의해 $\mathfrak{M} \models \delta_d[a, c]$이고 $\langle c, b \rangle \in \tilde{R}^{\mathfrak{M}}$이다. $\mathfrak{M}$이 그래프를 구조로 본 것이면 그런 열은 $i$에 $c_i$를 대응시킨 함수로서 길이 $l$인 걸음이다.

(iii) 원소를 넣은 논리식의 (4)의 (ii)와 (8)에 의해 문장이 참인 것은 정확히 $1 \le i < j \le k$인 모든 $i$, $j$에서 $\langle a_i, a_j \rangle \in \tilde{R}^{\mathfrak{M}}$인 $a_1, \dots, a_k \in V$가 있을 때이다. $T_{\mathrm{gr}}$의 첫째 문장에 의해 이때 $a_1, \dots, a_k$는 서로 다르므로 $\{a_1, \dots, a_k\}$는 원소를 $k$개 갖고, 둘째 문장에 의해 서로 다른 두 원소는 순서와 관계없이 인접한다. 거꾸로 그런 부분집합이 있으면 원소를 $a_1, \dots, a_k$로 늘어놓으면 된다.

(iv) 문장이 참인 것은 정확히 $\tilde{R}^{\mathfrak{M}} = \emptyset$일 때이고, $E_{\mathfrak{M}}$의 정의에 의해 정확히 $E_{\mathfrak{M}} = \emptyset$일 때이다.

**(5)** $n$이 자연수일 때 [[partial-order|부분순서와 전순서]]의 (6)의 (i)과 (4)에 의해 $\{1, \dots, n\}$은 정수의 순서로 전순서집합이고, $(\{1, \dots, n\}, \emptyset)$은 그래프이다. (1)과 (2)에 의해 $T_{\mathrm{lin}}$과 $T_{\mathrm{gr}}$는 정의역이 원소를 $n$개 갖는 모형을 모든 자연수 $n$에서 갖는다. $n = 1$과 $n = 2$에 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 (6)을 쓰면 된다.
:::

## 예시와 반례

:::example[길이가 2 이하인 걸음의 논리식]
$\delta_1 = (\delta_0 \lor \exists x_3 ((\delta_0)_\sigma \land x_3 \mathrel{\tilde{R}} x_2))$이고 $(\delta_0)_\sigma$는 $x_1 \doteq x_3$입니다. 그래서 $\mathfrak{M} \models \delta_1[a, b]$인 것은 정확히 $a = b$이거나 $\langle a, b \rangle \in \tilde{R}^{\mathfrak{M}}$일 때입니다. $\delta_2$에는 $(\delta_1)_\sigma$가 들어갑니다. $\delta_1$ 안의 묶인 변수 $x_3$은 새 자리 $x_3$과 부딪치지 않도록 $x_4$로 바뀌어
$$
\begin{aligned}
(\delta_1)_\sigma = \bigl(&x_1 \doteq x_3 \lor \exists x_4 (x_1 \doteq x_4 \\
&\land\ x_4 \mathrel{\tilde{R}} x_3)\bigr)
\end{aligned}
$$
가 됩니다. 꼭짓점이 $1, 2, 3, 4$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$인 그래프에서 $\delta_2[1, 3]$은 성립하고 $\delta_2[1, 4]$는 성립하지 않습니다.
:::

:::example[원소가 하나인 구조]
정의역이 $\{1\}$인 $L_<$-구조는 $\dot{<}$의 해석이 $\emptyset$인 것과 $\{\langle 1, 1 \rangle\}$인 것 두 개입니다. 앞의 것만 $T_{\mathrm{lin}}$의 모형입니다. 이 모형에서 $1$은 최소 원소이고, $1$ 바로 다음에 오는 원소는 없습니다. $T_{\mathrm{gr}}$에서도 정의역이 $\{1\}$인 모형은 변이 없는 그래프 하나뿐입니다.
:::

:::counterexample[두 문장 가운데 하나가 빠지면 그래프에서 오지 않는 구조]
정의역이 $\{1, 2\}$이고 $\tilde{R}$의 해석이 $\{\langle 1, 2 \rangle\}$인 $L_{\mathrm{gr}}$-구조에서는 비반사를 말하는 문장이 참이지만 대칭을 말하는 문장이 거짓입니다. $\{1, 2\}$가 변이면 $\langle 2, 1 \rangle$도 해석에 들어야 하므로 이 구조는 어느 $(V, E)$가 주는 구조도 아닙니다. 해석이 $\{\langle 1, 1 \rangle\}$인 구조에서는 대칭을 말하는 문장이 참이고 비반사를 말하는 문장이 거짓이며, 이것도 $(V, E)$가 주는 구조가 아닙니다.
:::

## 확인 질문

:::check[$K_1^\circ$는 무엇이고, $k = 1$일 때 (4)의 (iii)은 무엇을 말하는가?]
$1 \le i < j \le 1$인 쌍이 없으므로 $K_1^\circ$는 빈 유한 연언 $\top$입니다. $\exists x_1 \top$은 모든 구조에서 참이고, 정의역은 공집합이 아니므로 원소가 하나인 부분집합을 늘 가집니다. 원소가 하나이면 서로 다른 두 원소가 없으므로 조건도 성립합니다.
:::

:::check[순서의 관계 기호를 $\preceq$로 해석하면 $T_{\mathrm{lin}}$의 모형이 되는가?]
되지 않습니다. $a \preceq a$이므로 첫째 문장 $\forall x_1\, \neg\, x_1 \mathrel{\dot{<}} x_1$이 거짓입니다. 이 항목은 언제나 엄격한 부분 $\prec$로 해석합니다.
:::

:::check[전순서집합 $(\mathbb{Z}, \le)$와 $(\mathbb{N}, \le)$를 $L_<$-구조로 본 것은 동형인가?]
아닙니다. $(\mathbb{N}, \le)$에는 최소 원소 $1$이 있어 $\exists x_1 \forall x_2\, \neg\, x_2 \mathrel{\dot{<}} x_1$이 참이고, $(\mathbb{Z}, \le)$에는 최소 원소가 없어 거짓입니다. 참인 문장이 다르므로 동형이 아니고, 초등 동치도 아닙니다.
:::
