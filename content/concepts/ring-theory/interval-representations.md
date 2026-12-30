---
title: 구간 표현과 한 줄 퀴버의 표현의 분류
title_en: Interval Representations and Quivers of Type A
aliases: [구간 표현, 한 줄 퀴버의 표현, A_n형 퀴버의 직기약 표현, 지그재그 가군, 두 여과에 맞는 기저, interval module, interval representation, representations of quivers of type A, thin representation]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 꼭짓점이 한 줄로 늘어선 퀴버에서는 화살표의 방향이 어떻든, 잇달은 꼭짓점에 1차원 공간을 놓고 항등함수로 이은 구간 표현이 직기약 표현의 전부이다. 그래서 모든 유한차원 표현은 구간들의 모임으로 정해진다. 한 공간의 두 여과에 함께 맞는 기저가 언제나 있다는 것도 여기서 나온다.
requires: [field, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, direct-sum-of-quiver-representations, indecomposable-module, krull-schmidt-theorem, cancellation-for-direct-sums, tits-form-of-a-quiver, tits-form-of-dynkin-quivers, positive-roots-as-vectors-with-tits-form-one, graphs-without-euclidean-subgraphs, reflections-on-dimension-vectors, sinks-sources-and-admissible-orderings, coxeter-transformation-of-a-dynkin-quiver, reflection-functors-and-indecomposables, representations-as-modules-over-the-path-algebra, span-and-independence-over-a-field]
proof: full
sources:
  - ref: carlsson-de-silva-zigzag-persistence
    loc: "Definition 2.3, p.6; Proposition 2.4, p.6–7; Theorem 2.5, Definition 2.6, p.7; 4.1절, Theorem 4.1, p.17"
    checked: original
    note: "출처는 한 줄 퀴버의 유한차원 표현을 방향의 형 $\\tau$를 붙여 $\\tau$-가군이라 하고, 구간 가군 $\\mathbb{I}(b, d)$를 이 항목의 $\\mathsf{M}_{[b,d]}$로 정한다. Proposition 2.4 는 구간 가군이 직기약이라는 것이다. Theorem 2.5 가 (3)이고, 출처는 가브리엘 정리를 인용한 뒤 4.1절에서 구간마다의 중복도까지 적은 Theorem 4.1 로 따로 증명한다. Definition 2.6 의 중복집합이 표현으로 정해진다는 것이 (4)이다. 이 항목은 차원벡터를 콕세터 변환으로 되풀이해 반사하는 방법으로 증명한다."
  - ref: ringel-quivers-of-type-a
    loc: "Theorem, pp.1–2"
    checked: original
    note: "출처는 유한차원이라는 가정 없이, 기저를 늘리는 일만으로 모든 표현이 구간 표현의 직합임을 보인다. 이 항목은 유한차원 표현만 다룬다. (5)는 출처가 증명 뒤에 따름으로 적은 것이고, 두 여과를 화살표가 한 꼭짓점으로 모이는 퀴버의 표현으로 보는 방법이 같다. 예시 '평면의 두 직선'은 출처가 꼭짓점이 셋인 경우의 첫째 방향에서 다루는 두 부분공간의 배치이다(p.2)."
  - ref: etingof-introduction-to-representation-theory
    loc: "5.2절, Example 5.7, p.81; Example 5.9, p.81–83; 5.3절, Example 5.10, p.86"
    checked: original
    note: "Example 5.9 는 꼭짓점이 셋인 한 줄 퀴버의 두 방향에서 직기약 표현 여섯 개를 직접 구한다. 예시 '꼭짓점이 3개일 때'와 같은 대상이다. Example 5.7 은 확인 질문 '$n = 1$이면 정리는 무엇을 말할까요?'의 경우이다. 반례 '세 열에 함께 맞는 기저'의 세 직선은 Example 5.10 의 마지막 조각이다."
  - ref: thomas-coxeter-groups-and-quivers
    loc: "1.2 The Weyl group associated to Q, Example 1.2, p.3"
    checked: original
    note: "A_n 의 양의 실근이 e_i + e_{i+1} + … + e_j 라는 것을 적는다. (2)와 같다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체에서의 전수 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]], $n$은 자연수이고 $Q$는 꼭짓점이 $1, \dots, n$인 [[quiver|한 줄 퀴버]]이다. 화살표는 $a_1, \dots, a_{n-1}$이고, $a_k$는 $k \to k + 1$이거나 $k + 1 \to k$이다. 방향은 $k$마다 달라도 된다. 표현, 차원벡터, $\mathbb{Z}^{Q_0}$, $e_k$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 부분표현은 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]], 직합과 내부 직합은 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 것, 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것, 직합 중복도 $\operatorname{mult}_X(V)$는 [[krull-schmidt-theorem|크룰–슈미트 정리]]의 (4)의 것이다. 양근은 [[positive-roots-as-vectors-with-tits-form-one|티츠 형식의 값이 1인 벡터와 양근]]의 것, 생성 $\operatorname{span}_F$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이다.

**구간.** $1 \le i \le j \le n$인 정수 $i$, $j$에 대하여 $\{i, i + 1, \dots, j\}$를 $\{1, \dots, n\}$의 **구간**이라 하고 $[i, j]$로 쓴다. 구간은 공집합이 아니다. $e_{[i,j]} = e_i + e_{i+1} + \cdots + e_j \in \mathbb{Z}^{Q_0}$으로 둔다.

**구간 표현.** 꼭짓점 $k \in [i, j]$에서는 $F$, 다른 꼭짓점에서는 영공간 $\{0\}$이고, $k, k + 1 \in [i, j]$인 $a_k$에서는 $F$의 항등함수, 나머지 화살표에서는 영사상인 $Q$의 표현을 **구간 표현**(interval representation)이라 하고 $\mathsf{M}_{[i,j]}$로 쓴다. ($\mathsf{M}(V)$는 [[representations-as-modules-over-the-path-algebra|표현이 주는 경로 대수의 가군]]이다. 아래 첨자에 구간이 있는 $\mathsf{M}$은 표현이다.)

다음이 성립한다. $V$, $V'$은 $Q$의 유한차원 표현이다.

1. (구간 표현) $\underline{\dim}\,\mathsf{M}_{[i,j]} = e_{[i,j]}$이고 $\operatorname{End}_Q(\mathsf{M}_{[i,j]}) = \{c\,1 : c \in F\}$이다. 여기서 $1$은 항등사상이다. 따라서 구간 표현은 직기약 표현이다. 서로 다른 구간의 구간 표현은 동형이 아니다.
2. (양근) $Q$는 $\mathrm{A}_n$형 [[tits-form-of-dynkin-quivers|딘킨 퀴버]]이고, $Q$의 양근은 정확히 $e_{[i,j]}$($1 \le i \le j \le n$)이다. 이것들은 서로 다르고 모두 $\tfrac{1}{2}n(n + 1)$개이다.
3. (분류) $Q$의 모든 유한차원 직기약 표현은 정확히 하나의 구간 $[i, j]$에 대한 $\mathsf{M}_{[i,j]}$와 동형이다.
4. (모든 표현) $V$는 구간 표현의 유한 직합과 동형이고, 구간 $[i, j]$마다 직합에 나오는 $\mathsf{M}_{[i,j]}$의 개수는 $\operatorname{mult}_{\mathsf{M}_{[i,j]}}(V)$이다. $V \cong V'$인 것은 정확히 모든 구간 $[i, j]$에서 $\operatorname{mult}_{\mathsf{M}_{[i,j]}}(V) = \operatorname{mult}_{\mathsf{M}_{[i,j]}}(V')$일 때이다.
5. (두 여과에 맞는 기저) $W$가 $F$ 위의 유한차원 벡터공간이고 $m, l \ge 0$이며 $U_1 \subseteq U_2 \subseteq \cdots \subseteq U_m$과 $U'_1 \subseteq U'_2 \subseteq \cdots \subseteq U'_l$이 $W$의 부분공간의 두 열이라 하자. 그러면 $W$의 기저 $w_1, \dots, w_d$가 있어, $U_1, \dots, U_m, U'_1, \dots, U'_l$ 하나하나는 그 부분공간에 속하는 $w_h$들이 생성하는 부분공간이다.
:::

:::english
$F$ is a field, $n$ is a natural number and $Q$ is a line quiver with vertices $1, \dots, n$. Its arrows are $a_1, \dots, a_{n-1}$, and $a_k$ is $k \to k + 1$ or $k + 1 \to k$; the direction may vary with $k$. Representations, dimension vectors, $\mathbb{Z}^{Q_0}$ and $e_k$ are those of the item on representations of a quiver, subrepresentations and direct sums are those of the items with those names, indecomposable representations are those of the item on indecomposable modules and representations, and the multiplicity $\operatorname{mult}_X(V)$ is that of (4) of the Krull–Schmidt theorem. Positive roots are those of the item on vectors with Tits form one, and $\operatorname{span}_F$ is the span over a field.

**Intervals.** For integers $i$, $j$ with $1 \le i \le j \le n$, call $\{i, i + 1, \dots, j\}$ an interval of $\{1, \dots, n\}$ and write $[i, j]$. Intervals are not empty. Put $e_{[i,j]} = e_i + e_{i+1} + \cdots + e_j \in \mathbb{Z}^{Q_0}$.

**Interval representations.** The interval representation $\mathsf{M}_{[i,j]}$ is the representation of $Q$ that is $F$ at the vertices $k \in [i, j]$ and the zero space $\{0\}$ at the other vertices, the identity of $F$ at $a_k$ when $k, k + 1 \in [i, j]$, and the zero map at the remaining arrows. ($\mathsf{M}(V)$ is the module over the path algebra given by a representation; $\mathsf{M}$ with an interval as subscript is a representation.)

The following hold. $V$, $V'$ are finite-dimensional representations of $Q$.

1. (Interval representations) $\underline{\dim}\,\mathsf{M}_{[i,j]} = e_{[i,j]}$ and $\operatorname{End}_Q(\mathsf{M}_{[i,j]}) = \{c\,1 : c \in F\}$, where $1$ is the identity morphism. Hence interval representations are indecomposable. Interval representations of different intervals are not isomorphic.
2. (Positive roots) $Q$ is a Dynkin quiver of type $\mathrm{A}_n$, and the positive roots of $Q$ are exactly the $e_{[i,j]}$ ($1 \le i \le j \le n$). These are distinct, and there are $\tfrac{1}{2}n(n + 1)$ of them.
3. (Classification) Every finite-dimensional indecomposable representation of $Q$ is isomorphic to $\mathsf{M}_{[i,j]}$ for exactly one interval $[i, j]$.
4. (All representations) $V$ is isomorphic to a finite direct sum of interval representations, and for each interval $[i, j]$ the number of copies of $\mathsf{M}_{[i,j]}$ in the sum is $\operatorname{mult}_{\mathsf{M}_{[i,j]}}(V)$. We have $V \cong V'$ exactly when $\operatorname{mult}_{\mathsf{M}_{[i,j]}}(V) = \operatorname{mult}_{\mathsf{M}_{[i,j]}}(V')$ for every interval $[i, j]$.
5. (A basis adapted to two filtrations) Let $W$ be a finite-dimensional vector space over $F$, let $m, l \ge 0$, and let $U_1 \subseteq U_2 \subseteq \cdots \subseteq U_m$ and $U'_1 \subseteq U'_2 \subseteq \cdots \subseteq U'_l$ be two sequences of subspaces of $W$. Then $W$ has a basis $w_1, \dots, w_d$ such that each of $U_1, \dots, U_m, U'_1, \dots, U'_l$ is spanned by the $w_h$ that belong to it.
:::

## 직관

한 줄 퀴버의 표현은 벡터공간을 한 줄로 늘어놓고 이웃끼리 선형사상으로 이은 것입니다. 벡터 하나를 잡고 사상을 따라 옮겨 보면, 어디선가 나타나 몇 칸 동안 살아 있다가 $0$이 되어 사라집니다. 구간 표현 $\mathsf{M}_{[i,j]}$는 $i$에서 $j$까지만 살아 있는 벡터 하나입니다. 분류 정리는 모든 표현이 이런 "한 번 살다 가는 벡터"들을 겹쳐 놓은 것이라는 말입니다.

모든 화살표가 오른쪽을 향하면 이것은 그럴듯해 보입니다. 놀라운 것은 화살표의 방향이 섞여도 그대로 성립한다는 것입니다. 방향이 섞이면 벡터를 "따라간다"는 말의 뜻이 분명하지 않은데도 그렇습니다. 꼭짓점이 갈라지거나 고리가 있으면 이런 일은 일어나지 않습니다.

증명은 표현을 직접 자르지 않습니다. 직기약 표현의 차원벡터를 싱크를 따라 반사하면 언젠가 음수가 나오고, 그래서 차원벡터는 티츠 형식의 값이 $1$인 벡터입니다. 그런 벡터를 모두 세면 정확히 구간의 벡터들이고, 차원벡터가 표현을 정하므로 끝납니다.

(5)는 표현의 말로 옮긴 선형대수의 사실입니다. 부분공간의 열 하나에 맞는 기저는 작은 것부터 늘려 가면 얻습니다. 열이 둘이면 두 요구가 부딪칠 것 같지만, 두 열까지는 언제나 함께 맞출 수 있습니다.

## 증명

:::idea
$q_Q(e_{[i,j]})$는 꼭짓점의 개수에서 화살표의 개수를 뺀 $1$이고, 이런 벡터의 개수가 $\mathrm{A}_n$형의 양근의 개수와 같다. 직기약 표현의 차원벡터가 양근이라는 것은 반사를 되풀이하면 단위벡터를 지난다는 데서 나온다.
:::

:::hint
(5)에서 두 열을 양쪽 끝에서 $W$를 향해 모이는 한 줄 퀴버의 표현으로 보아라. 모든 사상이 단사이면 어떤 구간이 나올 수 있는가?
:::

:::proof
**(1)의 증명.** 차원벡터는 정의에서 읽는다. $f \in \operatorname{End}_Q(\mathsf{M}_{[i,j]})$이면 $k \in [i, j]$에서 $f_k$는 어떤 $c_k \in F$를 곱하는 사상이고 다른 꼭짓점에서는 영사상이다. $k, k + 1 \in [i, j]$이면 $a_k$의 사상이 항등함수이므로 $f$가 사상이라는 조건은 $c_k = c_{k+1}$이다. 따라서 $c_i = \cdots = c_j$이고 $f$는 상수배이다. 거꾸로 상수배는 사상이다. 구간 표현은 영표현이 아니므로 [[indecomposable-module|직기약가군과 직기약 표현]]의 (6)에 의해 직기약 표현이다. 구간이 다르면 차원벡터가 다르므로 동형이 아니다.

**(2)의 증명.** $Q$는 단순 퀴버이고 바탕 그래프의 꼭짓점 집합은 $\{1, \dots, n\}$, 변은 $\{k, k + 1\}$($1 \le k \le n - 1$)이다. 이것은 [[graphs-without-euclidean-subgraphs|유클리드 그래프가 없는 연결 그래프의 분류]]의 $\mathrm{A}_n$이므로 $Q$는 $\mathrm{A}_n$형 딘킨 퀴버이다. $x = e_{[i,j]}$이면 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 정의에 의해
$$
\begin{aligned}
q_Q(x) &= \sum_{k=1}^{n} x_k^2 - \sum_{k=1}^{n-1} x_kx_{k+1} \\
&= (j - i + 1) - (j - i) = 1
\end{aligned}
$$
이다. 둘째 합에서 $1$이 되는 항은 $i \le k \le j - 1$인 것이다. $x \ge 0$이므로 $x$는 $Q$의 양근이다. 구간이 다르면 벡터가 다르고, $i$마다 $j$는 $n + 1 - i$개이므로 이런 벡터는 $n + (n - 1) + \cdots + 1 = \tfrac{1}{2}n(n + 1)$개이다. [[positive-roots-as-vectors-with-tits-form-one|티츠 형식의 값이 1인 벡터와 양근]]의 (5)에 의해 $Q$의 양근도 $\tfrac{1}{2}n(n + 1)$개이므로 이것이 양근의 전부이다.

**(3)의 증명.** $V$가 유한차원 직기약 표현이고 $x = \underline{\dim}\,V$라 하자. $x \ge 0$이고 $x \ne 0$이다. (2)와 [[tits-form-of-dynkin-quivers|딘킨 퀴버와 티츠 형식의 양의 정부호성]]의 (1)에 의해 $Q$는 비순환 퀴버이므로, [[sinks-sources-and-admissible-orderings|퀴버의 허용 순서]]의 (2)의 (ii)에 의해 허용 순서 $i_1, \dots, i_n$이 있다. 이것을 되풀이한 열을 $j_1, j_2, \dots$라 하자. 그 항목의 (3)의 (i)에 의해 처음 몇 개를 잡아도 싱크의 열이다. [[coxeter-transformation-of-a-dynkin-quiver|퀴버의 콕세터 변환]]의 (4)의 (i)에 의해 $x^{[t]} \ge 0$이 아닌 가장 작은 $t \ge 1$이 있다. [[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (3)의 (ii)에 의해 $x^{[t-1]} = e_{j_t}$이다. [[reflections-on-dimension-vectors|차원벡터의 반사]]의 (2)의 (ii)에 의해 반사는 $q_Q$의 값을 바꾸지 않으므로 $q_Q(x) = q_Q(e_{j_t}) = 1$이고, $x$는 양근이다. (2)에 의해 $x = e_{[i,j]}$인 구간 $[i, j]$가 있다. $\mathsf{M}_{[i,j]}$는 차원벡터가 $x$인 직기약 표현이므로 반사 함자와 직기약 표현의 (3)의 (iii)에 의해 $V \cong \mathsf{M}_{[i,j]}$이다. 이런 구간이 하나뿐인 것은 (1)이다.

**(4)의 증명.** 직기약가군과 직기약 표현의 (3)의 (ii)에 의해 $V$는 직기약 표현인 부분표현의 내부 직합이고, (3)에 의해 각 조각은 구간 표현과 동형이다. $\mathsf{M}_{[i,j]}$와 동형인 조각의 개수가 직합 중복도이다. 유한차원인 모든 직기약 표현이 구간 표현과 동형이므로 뒤의 말은 [[cancellation-for-direct-sums|직합의 소거]]의 (5)의 (i)이다.

**(5)의 증명.** $\omega = m + 1$, $n = m + 1 + l$이라 하고, $k \le m$이면 $a_k : k \to k + 1$, $k \ge m + 1$이면 $a_k : k + 1 \to k$인 한 줄 퀴버 $Q$를 잡자. $1 \le k \le m$에서 $V_k = U_k$, $V_\omega = W$, $1 \le k \le l$에서 $V_{\omega + k} = U'_{l+1-k}$로 두고 모든 화살표에서 포함 함수를 잡으면 $V$는 $Q$의 표현이다. $V$의 모든 공간은 $W$의 부분공간이고, 모든 화살표의 사상은 단사이다.

(4)의 증명과 같이 $V$는 부분표현 $X^{(1)}, \dots, X^{(d)}$의 내부 직합이고 $X^{(h)} \cong \mathsf{M}_{[i_h,j_h]}$이다. $\omega \in [i_h, j_h]$임을 보인다. $j_h < \omega$라 하자. 화살표 $a_{j_h} : j_h \to j_h + 1$에서 $X^{(h)}$의 사상은 영공간이 아닌 $X^{(h)}_{j_h}$를 영공간 $X^{(h)}_{j_h + 1}$로 보내므로 단사가 아니다. 이것은 $V$의 단사인 사상을 제한한 것이므로 모순이다. $i_h > \omega$라 하면 화살표 $a_{i_h - 1} : i_h \to i_h - 1$에서 같은 모순이 나온다. 그러므로 $\omega \in [i_h, j_h]$이다.

따라서 $X^{(h)}_\omega$는 $1$차원이다. 영벡터가 아닌 $w_h \in X^{(h)}_\omega$를 잡으면 $W = V_\omega$는 $X^{(1)}_\omega, \dots, X^{(d)}_\omega$의 내부 직합이므로 $w_1, \dots, w_d$는 $W$의 기저이다. $k$를 $Q$의 꼭짓점이라 하자. $k \in [i_h, j_h]$이면 $k$에서 $\omega$로 가는 화살표들의 포함 함수를 합성한 것이 $X^{(h)}_k$를 $X^{(h)}_\omega$ 안으로 보내고 두 공간은 $1$차원이므로, $W$의 부분공간으로서 $X^{(h)}_k = X^{(h)}_\omega = \operatorname{span}_F(w_h)$이다. $k \notin [i_h, j_h]$이면 $X^{(h)}_k = \{0\}$이다. $V_k$는 $X^{(1)}_k, \dots, X^{(d)}_k$의 합이므로, $k \in [i_h, j_h]$인 $w_h$들이 생성한다. $w_1, \dots, w_d$는 일차독립이므로 $V_k$에 속하는 $w_h$는 이것들뿐이다.
:::

## 예시와 반례

:::example[꼭짓점이 3개일 때]
구간은 여섯 개이고 차원벡터는
$$
\begin{aligned}
&(1, 0, 0),\ (0, 1, 0),\ (0, 0, 1), \\
&(1, 1, 0),\ (0, 1, 1),\ (1, 1, 1)
\end{aligned}
$$
입니다. $1 \to 2 \to 3$이든 $1 \to 2 \leftarrow 3$이든 직기약 표현의 차원벡터는 이 여섯 개입니다. 방향이 바뀌면 화살표에 놓인 항등함수의 방향만 바뀝니다. $(1, 0, 1)$은 구간의 벡터가 아니므로 이 차원벡터를 갖는 표현은 $\mathsf{M}_{[1,1]} \oplus \mathsf{M}_{[3,3]}$뿐입니다.
:::

:::example[평면의 두 직선]
$W = F^2$, $U_1 = \operatorname{span}_F(e_1)$, $U'_1 = \operatorname{span}_F(e_1 + e_2)$이면 $w_1 = e_1$, $w_2 = e_1 + e_2$가 (5)의 기저입니다. 표준기저는 $U'_1$에 맞지 않습니다. $e_1$, $e_2$는 모두 $U'_1$에 속하지 않기 때문입니다. $1 \to 2 \leftarrow 3$의 표현으로는 $\mathsf{M}_{[1,2]} \oplus \mathsf{M}_{[2,3]}$입니다.
:::

:::counterexample[세 열에 함께 맞는 기저]
$W = F^2$에서 $\operatorname{span}_F(e_1)$, $\operatorname{span}_F(e_2)$, $\operatorname{span}_F(e_1 + e_2)$를 각각 길이가 $1$인 열로 보면, 셋에 모두 맞는 기저는 세 직선에서 벡터를 하나씩 포함해야 하므로 벡터가 세 개 필요합니다. $\dim_F W = 2$이므로 그런 기저는 없습니다. (5)는 열이 둘일 때의 말입니다. 이 세 직선은 꼭짓점 하나에 화살표 셋이 모이는 $3$-부분공간 퀴버의 직기약 표현을 줍니다.
:::

## 확인 질문

:::check[$n = 1$이면 정리는 무엇을 말할까요?]
화살표가 없으므로 표현은 유한차원 벡터공간 하나이고, 구간은 $[1, 1]$ 하나입니다. (4)는 모든 유한차원 벡터공간이 $F$의 유한 직합과 동형이고 그 개수가 하나로 정해진다는 것, 곧 기저가 있고 차원이 잘 정해진다는 말입니다.
:::

:::check[$\mathsf{M}_{[1,2]}$는 $\mathsf{M}_{[1,1]} \oplus \mathsf{M}_{[2,2]}$와 차원벡터가 같습니다. (3)의 증명에서 차원벡터가 표현을 정한다는 말과 어긋나지 않을까요?]
어긋나지 않습니다. 차원벡터가 정하는 것은 직기약 표현입니다. $\mathsf{M}_{[1,1]} \oplus \mathsf{M}_{[2,2]}$는 직기약 표현이 아니므로 $\mathsf{M}_{[1,2]}$와 차원벡터가 같아도 됩니다.
:::
