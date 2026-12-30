---
title: 딘킨 퀴버의 직기약 표현의 자기준동형과 Ext¹
title_en: Endomorphisms and Self-Extensions of Indecomposables over Dynkin Quivers
aliases: [딘킨 퀴버의 직기약 표현은 벽돌이다, 자기확대가 없는 직기약 표현, 차원벡터가 정해진 표현의 개수, 양근의 합으로 쓰는 방법의 수, bricks over Dynkin quivers, rigid indecomposables, Kostant partitions and representations]
kind: theorem
field: ring-theory
msc: ["16G20", "16E30"]
level: undergrad
summary: 딘킨 퀴버의 직기약 표현은 자기준동형이 상수배뿐이고 자기 자신에 의한 확대는 모두 갈라진다. 차원벡터가 정해진 표현은 동형을 빼고 유한 개이고, 그 개수는 그 벡터를 양근의 합으로 쓰는 방법의 수이다. 사이클이 있는 퀴버에서는 자기준동형이 더 있는 직기약 표현이 있다.
requires:
  - field
  - representation-of-a-quiver
  - tits-form-of-a-quiver
  - first-extension-space-of-representations
  - indecomposable-module
  - tits-form-of-dynkin-quivers
  - positive-roots-as-vectors-with-tits-form-one
  - quivers-containing-a-cycle-have-infinitely-many-indecomposables
  - sinks-sources-and-admissible-orderings
  - indecomposables-over-dynkin-quivers-reach-simples
  - reflection-functors-preserve-hom
  - gabriel-theorem-for-dynkin-quivers
  - euler-form-as-hom-minus-ext
  - direct-sum-of-quiver-representations
  - subrepresentation-and-quotient-representation
  - basis-of-quotient-of-polynomial-ring
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "7.3절, Proposition 7.3.3, p.24; 5.1절, Remark 5.1.2, p.17; 5.3절, Proposition 5.3.2, p.19"
    checked: original
    note: "Proposition 7.3.3 은 preprojective 이거나 preinjective 인 직기약 표현의 자기준동형환이 체 k 라는 것이고, Remark 5.1.2 에 의해 딘킨 퀴버의 직기약 표현이 모두 여기에 든다. (1)의 앞부분이 이것이다. (4)의 표현은 Proposition 5.3.2 의 X(p) 에서 p = 2 인 것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "5.2절, Example 5.8, p.81"
    checked: original
    note: "출처는 선형사상 하나를 핵, 상과 그 여공간으로 나누어 화살표가 하나인 퀴버의 표현을 세 직기약 표현의 직합으로 적는다. 예시 '선형사상 하나와 계수'와 같은 대상이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체에서의 전수 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이다. 표현, $\operatorname{Hom}_Q$, $\operatorname{End}_Q$, $1_V$, 차원벡터는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이고, 오일러 형식 $\langle x, y \rangle_Q$는 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 것, $\operatorname{Ext}^1_Q$와 확대는 [[first-extension-space-of-representations|퀴버의 표현의 확대와 Ext¹]]의 것, 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이다. 표현은 모두 $F$ 위의 유한차원 표현이다. (1)–(3)에서 $Q$는 [[tits-form-of-dynkin-quivers|딘킨 퀴버]]이고, $Q$의 양근은 [[positive-roots-as-vectors-with-tits-form-one|티츠 형식의 값이 1인 벡터와 양근]]의 것이다.

1. (자기준동형과 자기확대) $V$가 $Q$의 직기약 표현이면 $\operatorname{End}_Q(V) = \{c\,1_V : c \in F\}$이고 $\operatorname{Ext}^1_Q(V, V) = \{0\}$이다. 따라서 $V$의 $V$에 의한 모든 확대는 갈라지고, $0 \to V \to E \to V \to 0$이 짧은 완전열이면 $E \cong V \oplus V$이다.
2. (두 표현 사이) $V$, $W$가 $Q$의 표현이면
   $$
   \begin{aligned}
   &\dim_F \operatorname{Hom}_Q(V, W) \\
   &\quad - \dim_F \operatorname{Ext}^1_Q(V, W) \\
   &= \langle \underline{\dim}\,V, \underline{\dim}\,W \rangle_Q
   \end{aligned}
   $$
   이다. $V$와 $W$가 직기약 표현이고 동형이 아니면, $f : V \to W$와 $g : W \to V$가 사상일 때 언제나 $g \circ f = 0$이다.
3. (차원벡터가 정해진 표현의 개수) $\alpha^{(1)}, \dots, \alpha^{(N)}$이 $Q$의 양근을 한 번씩 늘어놓은 열이고, $V^{(k)}$는 차원벡터가 $\alpha^{(k)}$인 직기약 표현이라 하자. $d \in \mathbb{Z}^{Q_0}$이고 $d \ge 0$일 때
   $$
   \begin{aligned}
   P(d) = \Bigl\{&(m_1, \dots, m_N) : \\
   &m_1, \dots, m_N \ge 0, \\
   &\sum_{k=1}^{N} m_k\alpha^{(k)} = d\Bigr\}
   \end{aligned}
   $$
   로 두자. 여기서 $m_k$는 정수이다. $P(d)$는 유한집합이고, 차원벡터가 $d$인 $Q$의 모든 표현은 정확히 하나의 $m \in P(d)$에 대한 $\bigoplus_{k=1}^{N} (V^{(k)})^{m_k}$와 동형이다. 개수 $|P(d)|$는 화살표의 방향과 체에 상관없다.
4. (사이클이 있을 때) $Q$가 [[quivers-containing-a-cycle-have-infinitely-many-indecomposables|사이클 퀴버]]이면 모든 꼭짓점에서 차원이 $2$인 표현 $X(2)$는 직기약 표현이지만 $\dim_F \operatorname{End}_Q(X(2)) = 2$이고 $\dim_F \operatorname{Ext}^1_Q(X(2), X(2)) = 2$이다.
:::

:::english
Let $F$ be a field. All representations are finite-dimensional representations over $F$. In (1)–(3), $Q$ is a Dynkin quiver.

1. (Endomorphisms and self-extensions) If $V$ is an indecomposable representation of $Q$, then $\operatorname{End}_Q(V) = \{c\,1_V : c \in F\}$ and $\operatorname{Ext}^1_Q(V, V) = \{0\}$. Hence every extension of $V$ by $V$ splits, and if $0 \to V \to E \to V \to 0$ is a short exact sequence, then $E \cong V \oplus V$.
2. (Between two representations) If $V$ and $W$ are representations of $Q$, then
   $$
   \begin{aligned}
   &\dim_F \operatorname{Hom}_Q(V, W) \\
   &\quad - \dim_F \operatorname{Ext}^1_Q(V, W) \\
   &= \langle \underline{\dim}\,V, \underline{\dim}\,W \rangle_Q.
   \end{aligned}
   $$
   If $V$ and $W$ are indecomposable and not isomorphic, then $g \circ f = 0$ for all morphisms $f : V \to W$ and $g : W \to V$.
3. (The number of representations with a given dimension vector) Let $\alpha^{(1)}, \dots, \alpha^{(N)}$ be a list of the positive roots of $Q$, each occurring once, and let $V^{(k)}$ be an indecomposable representation with dimension vector $\alpha^{(k)}$. For $d \in \mathbb{Z}^{Q_0}$ with $d \ge 0$ put
   $$
   \begin{aligned}
   P(d) = \Bigl\{&(m_1, \dots, m_N) : \\
   &m_1, \dots, m_N \ge 0, \\
   &\sum_{k=1}^{N} m_k\alpha^{(k)} = d\Bigr\},
   \end{aligned}
   $$
   where the $m_k$ are integers. Then $P(d)$ is a finite set, and every representation of $Q$ with dimension vector $d$ is isomorphic to $\bigoplus_{k=1}^{N} (V^{(k)})^{m_k}$ for exactly one $m \in P(d)$. The number $|P(d)|$ depends neither on the directions of the arrows nor on the field.
4. (When there is a cycle) If $Q$ is a cycle quiver, then the representation $X(2)$, whose dimension is $2$ at every vertex, is indecomposable, but $\dim_F \operatorname{End}_Q(X(2)) = 2$ and $\dim_F \operatorname{Ext}^1_Q(X(2), X(2)) = 2$.
:::

## 직관

직기약 표현의 자기준동형은 동형사상이거나 멱영입니다. 조르당 블록처럼 멱영인 자기준동형이 남아 있는 직기약 표현도 많습니다. 딘킨 퀴버에서는 그런 여분이 없습니다. 반사 함자는 사상의 공간을 그대로 옮기고, 끝에 있는 단순표현의 자기준동형은 상수배뿐이기 때문입니다.

자기준동형의 차원이 $1$이라는 것을 알면 Ext¹은 계산할 것이 없습니다. 둘의 차원의 차가 $q_Q(\underline{\dim}\,V) = 1$이므로 Ext¹의 차원은 $0$입니다. 레고 블록에 빗대면, 같은 모양의 블록 둘을 이어 붙이는 방법이 나란히 놓는 것 하나뿐이라는 뜻입니다. 다른 모양의 블록 사이에는 다르게 이어 붙이는 방법이 있을 수 있습니다.

(3)은 [[gabriel-theorem-for-dynkin-quivers|가브리엘 정리]]를 표현의 개수를 세는 말로 바꾼 것입니다. 행렬의 묶음을 기저 변환으로 나눈 가짓수가, 벡터 하나를 양근 몇 개의 합으로 쓰는 가짓수와 같습니다.

## 증명

:::idea
자기준동형은 반사 함자를 되풀이해 단순표현까지 옮겨서 센다. Ext¹은 차원의 식에서, 개수는 가브리엘 정리의 분해에서 바로 나온다.
:::

:::hint
직기약 표현이 싱크의 열을 따라 $0$이 될 때 자기준동형이 어떤지는 반사 함자와 사상의 공간의 (5)가 말한다.
:::

:::hint
(2)의 뒷부분에서 $g \circ f$는 $V$의 자기준동형이므로 상수배이다. 그 상수가 $0$이 아니면 $V$는 $W$의 직합인자가 된다.
:::

:::proof
**(1)의 증명.** 허용 순서를 하나 정하고 되풀이한 열을 $j_1, j_2, \dots$라 하자. [[sinks-sources-and-admissible-orderings|퀴버의 허용 순서]]의 (3)의 (i)에 의해 그 앞부분은 싱크의 열이다. [[indecomposables-over-dynkin-quivers-reach-simples|딘킨 퀴버의 직기약 표현은 단순표현으로 내려간다]]의 (1)의 (ii)에 의해 $V^{[t]} = 0$인 $t \ge 1$이 있으므로, [[reflection-functors-preserve-hom|반사 함자와 사상의 공간]]의 (5)를 $T = t$에 쓰면 $\operatorname{End}_Q(V) = \{c\,1_V : c \in F\}$이다. $V \ne 0$이므로 $1_V \ne 0$이고 이 공간의 차원은 $1$이다. [[gabriel-theorem-for-dynkin-quivers|가브리엘 정리 (딘킨 퀴버)]]의 (1)에 의해 $q_Q(\underline{\dim}\,V) = 1$이고, 이 값은 $\langle \underline{\dim}\,V, \underline{\dim}\,V \rangle_Q$이다. [[euler-form-as-hom-minus-ext|Hom 과 Ext¹ 의 차원의 차]]의 (2)에 의해 $1 - \dim_F \operatorname{Ext}^1_Q(V, V) = 1$이므로 $\operatorname{Ext}^1_Q(V, V) = \{0\}$이다. 퀴버의 표현의 확대와 Ext¹의 (5)에 의해 $V$의 $V$에 의한 모든 확대는 갈라지고, [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (6)의 (iii)에 의해 $E \cong V \oplus V$이다. ($V$가 유한차원이므로 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 (4)와 (5)의 (i)에 의해 $E$도 유한차원이고, 이 짧은 완전열은 확대이다.)

**(2)의 증명.** 첫 식은 Hom 과 Ext¹ 의 차원의 차의 (1)의 오른쪽이 오일러 형식의 정의와 같다는 것이다. $V$와 $W$가 동형이 아닌 직기약 표현이라 하고, $g \circ f \ne 0$이라 하자. (1)에 의해 $g \circ f = c\,1_V$이고 $c \ne 0$이다. $\beta = c^{-1}g$로 두면 $\beta \circ f = 1_V$이므로 퀴버의 표현의 직합의 (6)의 (ii)에 의해 $W \cong V \oplus X$인 표현 $X$가 있다. $W$가 직기약 표현이고 $V \ne 0$이므로 직기약가군과 직기약 표현의 (2)의 (ii)에 의해 $X = 0$이고 $W \cong V$이다. 이것은 모순이다.

**(3)의 증명.** $m \in P(d)$라 하자. 양근 $\alpha^{(k)}$는 $0$ 이상이고 $0$이 아니므로 좌표의 합이 $1$ 이상인 정수이다. $d = \sum_{k} m_k\alpha^{(k)}$의 좌표를 모두 더하면 $\sum_{k} m_k \le \sum_{i \in Q_0} d_i$이다. 따라서 모든 $m_k$는 $0$ 이상 $\sum_{i} d_i$ 이하인 정수이고, 이런 열은 유한 개이므로 $P(d)$는 유한집합이다.

$V$의 차원벡터가 $d$라 하자. 가브리엘 정리의 (4)에 의해 $V \cong \bigoplus_{k} (V^{(k)})^{m_k}$인 $m$이 정확히 하나 있고 $\sum_{k} m_k\alpha^{(k)} = \underline{\dim}\,V = d$이므로 $m \in P(d)$이다. $m \in P(d)$이면 $\bigoplus_{k} (V^{(k)})^{m_k}$의 차원벡터는 $d$이다. $P(d)$는 양근의 목록만으로 정해지고, 가브리엘 정리의 (5)에 의해 양근은 화살표의 방향을 바꾸어도, 체를 바꾸어도 같다.

**(4)의 증명.** $Q$의 꼭짓점이 $n$개라 하자. 사이클이 있는 퀴버의 직기약 표현의 (2)에 의해 $X(2)$는 직기약 표현이고, (1)에 의해 $\operatorname{End}_Q(X(2))$는 $F[X]/X^2F[X]$와 $F$-대수로서 동형이다. [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]에 의해 그 차원은 $2$이다. 사이클 퀴버의 꼭짓점과 화살표는 $n$개씩이고 $X(2)$는 모든 꼭짓점에서 차원이 $2$이므로, Hom 과 Ext¹ 의 차원의 차의 (2)의 오른쪽은 $4n - 4n = 0$이다. 따라서 $\operatorname{Ext}^1_Q(X(2), X(2))$의 차원도 $2$이다.
:::

## 예시와 반례

:::example[선형사상 하나와 계수]
$1 \to 2$의 양근은 $(1, 0)$, $(0, 1)$, $(1, 1)$이고, $(p, r)$을 이들의 합으로 쓰는 방법은 $(1, 1)$을 몇 번 쓰는지로 정해집니다. 그 횟수는 $0$부터 $p$와 $r$ 가운데 작은 수까지입니다. $p = 3$, $r = 2$이면 방법은 셋입니다. $(3, 2)$인 표현은 $F^3$에서 $F^2$로의 선형사상 하나이고, 가능한 세 종류는 상의 차원이 $0$, $1$, $2$인 것입니다.
:::

:::example[사상은 한쪽으로만]
$1 \to 2$에서 $P$를 두 공간이 $F$이고 사상이 항등함수인 표현이라 합시다. $\mathsf{S}_2$에서 $P$로 가는 $0$이 아닌 사상과 $P$에서 $\mathsf{S}_1$로 가는 $0$이 아닌 사상이 있습니다. 반대 방향을 봅시다. $P$에서 $\mathsf{S}_2$로의 사상 $f$는 화살표에서 $f_2 \circ P_a = 0$을 만족해야 하므로 $f_2 = 0$이고, $f_1$은 영공간으로 가므로 $f = 0$입니다. (2)의 둘째 문장이 말하는 $g \circ f = 0$이 여기서는 두 사상 가운데 하나가 $0$이어서 성립합니다.
:::

:::counterexample[직기약이 아니면 자기확대가 있을 수 있는 예]
$1 \to 2$에서 $V = \mathsf{S}_1 \oplus \mathsf{S}_2$의 차원벡터는 $(1, 1)$이고 $q(1, 1) = 1$입니다. $V$의 자기준동형은 두 꼭짓점에서 상수를 따로 고를 수 있으므로 $2$차원이고, 차원의 식에서 $\operatorname{Ext}^1(V, V)$는 $1$차원입니다. 차원벡터가 양근이라는 것만으로는 (1)이 나오지 않습니다.
:::

## 확인 질문

:::check[한 줄로 이은 퀴버 1 → 2 → 3 → 4 에서 모든 꼭짓점의 차원이 1 인 표현은 동형을 빼고 몇 개일까요?]
$8$개입니다. 화살표마다 사상은 $F$에서 $F$로의 사상이므로 $0$이거나 동형사상입니다. 동형사상인 화살표마다 기저를 이어서 고르면 모두 항등함수로 만들 수 있으므로, 세 화살표에서 $0$인지 아닌지만 남아 $2^3 = 8$개입니다. (3)으로 세어도 같습니다. $(1, 1, 1, 1)$을 양근의 합으로 쓰는 것은 $1, 2, 3, 4$를 이어진 토막으로 자르는 것과 같고, 자를 수 있는 자리가 셋입니다.
:::

:::check[직기약 표현 V 와 W 의 차원벡터에서 오일러 형식의 값이 음수이면 무엇을 알 수 있을까요?]
(2)의 식에서 $\dim_F \operatorname{Ext}^1_Q(V, W)$가 $0$보다 크므로, 갈라지지 않는 $V$의 $W$에 의한 확대가 있습니다. $1 \to 2$에서 $V = \mathsf{S}_1$, $W = \mathsf{S}_2$이면 $\langle e_1, e_2 \rangle = -1$이고, 두 공간이 $F$이고 사상이 항등함수인 표현이 그런 확대의 가운데에 놓입니다.
:::
