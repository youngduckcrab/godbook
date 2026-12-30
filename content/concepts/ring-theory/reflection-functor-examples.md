---
title: 반사 함자로 표현 만들기
title_en: Constructing Representations with Reflection Functors
aliases: [차원벡터에서 직기약 표현 만들기, 반사 함자의 계산, 여핵으로 표현 만들기, 단순표현에서 되짚기, constructing indecomposable representations, computing with reflection functors]
kind: method
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 차원벡터 하나가 주어졌을 때 싱크를 따라 차원벡터만 반사해 보고, 단순표현의 차원벡터에 이르면 온 길을 여핵으로 되짚어 그 차원벡터를 갖는 직기약 표현을 행렬로 만드는 방법이다. 만든 표현은 동형을 빼고 하나뿐이고 자기준동형은 상수배뿐이다. 음수가 먼저 나오면 그런 직기약 표현이 없다는 것을 안다.
requires: [field, quiver, representation-of-a-quiver, reflections-on-dimension-vectors, coxeter-transformation-of-a-dynkin-quiver, tits-form-of-dynkin-quivers, positive-roots-as-vectors-with-tits-form-one, sinks-sources-and-admissible-orderings, indecomposable-module, reflection-functor, reflection-functors-and-indecomposables, reflection-functors-preserve-hom]
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Example 5.38, p.96; Corollary 5.37 의 증명, p.96"
    checked: original
    note: "출처는 D₄ 퀴버에서 차원벡터 (1, 1, 1, 2) 인 직기약 표현을 단순표현에 반사 함자를 차례로 써서 만든다. 예시 '한 점으로 모이는 세 직선'이 같은 차원벡터를 다룬다. Corollary 5.37 의 증명은 양근에서 단순근까지 반사로 내려간 뒤 단순표현에서 반사 함자로 되짚어 올라간다. 이 항목의 방법이 이것이다."
  - ref: krause-quivers-reflection-functors
    loc: "3.3 Reflection functors, (2), p.9; Lemma 3.3.3, p.10; 9.3 Kronecker quiver representations, p.31"
    checked: original
    note: "소스의 반사 함자를 여핵으로 정한 것과 직기약 표현에서 차원벡터가 반사로 옮겨진다는 것이다. 이 방법의 한 걸음이 이 둘이다. 예시 '크로네커 퀴버의 차원벡터가 2, 3 인 표현'은 9.3 의 P_2 와 동형이고, 반례 '끝나지 않는 계산'의 차원벡터 (1, 1) 인 표현은 R_{1,λ} 이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 무작위 표현의 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q$는 비순환 [[quiver|퀴버]]이며 $x \in \mathbb{Z}^{Q_0}$, $x \ge 0$, $x \ne 0$이다. 표현은 유한차원이고, 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이며, 나머지 기호는 [[representation-of-a-quiver|퀴버의 표현과 사상]], [[reflections-on-dimension-vectors|차원벡터의 반사]], [[reflection-functor|반사 함자]]의 것이다. $\underline{\dim}\,V = x$인 직기약 표현 $V$가 있는지 알아보고 있으면 만드는 방법은 다음과 같다.

1. (싱크의 열) $Q$의 [[sinks-sources-and-admissible-orderings|허용 순서]] $i_1, \dots, i_n$을 하나 정하고, 이것을 되풀이한 열을 $j_1, j_2, \dots$라 한다.
2. (내려가기) $x^{[0]} = x$, $x^{[t]} = s_{j_t}(x^{[t-1]})$을 차례로 계산하다가, $x^{[t]} \ge 0$이 아닌 첫 $t$에서 멈춘다.
3. (판정) $x^{[t-1]} = e_{j_t}$가 아니면 $\underline{\dim}\,V = x$인 직기약 표현은 없다.
4. (올라가기) $x^{[t-1]} = e_{j_t}$이면 $Q^{[t-1]}$의 표현 $\mathsf{S}_{j_t}$에서 출발해 $\mathcal{R}_{j_{t-1}}^-, \dots, \mathcal{R}_{j_1}^-$를 차례로 쓴다. 한 걸음은 소스 $i$에서 나가는 사상들을 모은 $\zeta_{V,i} : V_i \to V_i^{\mathrm{out}}$의 상의 기저를 $V_i^{\mathrm{out}}$의 기저로 늘리고, 늘린 벡터들의 상을 몫공간의 기저로 하여 화살표마다 행렬을 읽는 것이다.
5. (결과) 얻은 표현 $V$는 $\underline{\dim}\,V = x$인 $Q$의 직기약 표현이고, $\underline{\dim}\,V' = x$인 직기약 표현 $V'$은 모두 $V$와 동형이며, $\operatorname{End}_Q(V) = \{c\,1_V : c \in F\}$이다.

2에서 멈추지 않는 $x$가 있을 수 있고, 그런 $x$에 대해서는 이 방법으로 아무것도 알 수 없다. $Q$가 [[tits-form-of-dynkin-quivers|딘킨 퀴버]]이면 2는 언제나 멈추고, $x$가 $Q$의 [[positive-roots-as-vectors-with-tits-form-one|양근]]이면 언제나 4로 간다.
:::

:::english
$F$ is a field, $Q$ is an acyclic quiver, and $x \in \mathbb{Z}^{Q_0}$ with $x \ge 0$ and $x \ne 0$. Representations are finite-dimensional, indecomposable representations are those of the item on indecomposable modules and representations, and the other symbols are those of the items on representations of a quiver, on reflections on dimension vectors and on reflection functors. The following method finds out whether there is an indecomposable representation $V$ with $\underline{\dim}\,V = x$, and constructs it if there is.

1. (Sink sequence) Choose an admissible ordering $i_1, \dots, i_n$ of $Q$ and let $j_1, j_2, \dots$ be the sequence repeating it.
2. (Going down) Compute $x^{[0]} = x$, $x^{[t]} = s_{j_t}(x^{[t-1]})$ in turn, and stop at the first $t$ for which $x^{[t]} \ge 0$ fails.
3. (Decision) If $x^{[t-1]} = e_{j_t}$ fails, there is no indecomposable representation $V$ with $\underline{\dim}\,V = x$.
4. (Going up) If $x^{[t-1]} = e_{j_t}$, start from the representation $\mathsf{S}_{j_t}$ of $Q^{[t-1]}$ and apply $\mathcal{R}_{j_{t-1}}^-, \dots, \mathcal{R}_{j_1}^-$ in turn. One step consists of extending a basis of the image of $\zeta_{V,i} : V_i \to V_i^{\mathrm{out}}$, which collects the maps leaving the source $i$, to a basis of $V_i^{\mathrm{out}}$, taking the images of the added vectors as a basis of the quotient space, and reading off a matrix for each arrow.
5. (Result) The representation $V$ obtained is an indecomposable representation of $Q$ with $\underline{\dim}\,V = x$; every indecomposable representation $V'$ with $\underline{\dim}\,V' = x$ is isomorphic to $V$; and $\operatorname{End}_Q(V) = \{c\,1_V : c \in F\}$.

There may be $x$ for which step 2 does not stop, and for such $x$ this method tells nothing. If $Q$ is a Dynkin quiver, step 2 always stops, and if $x$ is a positive root of $Q$, the method always goes on to step 4.
:::

## 직관

직기약 표현을 찾는 일을 행렬로 바로 하면, 아무 행렬이나 놓아 보고 나뉘지 않는지를 확인해야 합니다. 이 방법은 순서를 바꿉니다. 먼저 정수 벡터만 보고 어디까지 줄일 수 있는지 계산합니다. 벡터가 $e_j$까지 줄어들면, 그 끝에 있는 표현은 물어볼 것도 없이 $\mathsf{S}_j$입니다. 그다음 온 길을 거꾸로 가면서 표현을 하나씩 만듭니다. 매듭을 풀어 본 순서를 적어 두었다가 거꾸로 하면 매듭이 다시 묶이는 것과 같습니다.

올라가는 한 걸음은 여핵의 계산이고, 행렬로는 기저를 늘리는 일입니다. 처음에는 $1 \times 1$ 행렬뿐이다가 걸음마다 나가는 화살표들의 공간을 모아 새 공간을 만들면서 행렬이 자랍니다.

## 왜 올바른가

$j_1, j_2, \dots$의 앞부분은 모두 $Q$의 싱크의 열입니다([[sinks-sources-and-admissible-orderings|퀴버의 허용 순서]]의 (3)의 (i)). 2에서 멈춘 $t$를 $T$로 두고 [[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (3)을 씁니다.

- $\underline{\dim}\,V = x$인 직기약 표현이 있으면 (3)의 (ii)에 의해 $x^{[t-1]} = e_{j_t}$입니다. 그래서 3의 판정이 맞습니다.
- $x^{[t-1]} = e_{j_t}$이면 멈추기 전의 벡터는 모두 $0$ 이상이므로, (3)의 (iv)에 의해 4에서 얻은 표현은 차원벡터가 $x$인 직기약 표현입니다.
- 같은 차원벡터의 직기약 표현이 모두 동형이라는 것은 (3)의 (iii)입니다.
- 이 표현을 싱크의 열을 따라 반사하면 $V^{[t]} = 0$이므로, 자기준동형이 상수배뿐이라는 것은 [[reflection-functors-preserve-hom|반사 함자와 사상의 공간]]의 (5)입니다.

한 걸음의 행렬이 맞는 까닭은 $\mathcal{R}_i^-$의 정의입니다. 새 화살표의 사상은 $y$를 $\iota_a(y) + \operatorname{Ran} \zeta_{V,i}$로 보내므로, $\iota_a(y)$를 늘린 기저로 적은 뒤 $\operatorname{Ran} \zeta_{V,i}$ 쪽의 좌표를 버리면 됩니다. 중간의 표현은 모두 직기약 표현이므로 $\zeta_{V,i}$는 언제나 단사이고, 차원은 2에서 계산한 벡터와 맞아야 합니다. 이것이 계산의 검산이 됩니다.

딘킨 퀴버에서 2가 멈추고 양근이 4로 간다는 것은 [[coxeter-transformation-of-a-dynkin-quiver|콕세터 변환]]의 (4)입니다.

## 예시와 반례

:::example[화살표 하나에서 연습하기]
$1 \to 2$의 허용 순서는 $2, 1$입니다. $x = (1, 1)$이면 $x^{[1]} = s_2(1, 1) = (1, 0)$이고, $x^{[2]} = s_1(1, 0) = (-1, 0)$에서 멈춥니다. $x^{[1]} = e_1$이고 $j_2 = 1$이므로 4로 갑니다. $Q^{[1]}$은 $2 \to 1$이고 $\mathsf{S}_1$에서 $\mathcal{R}_2^-$를 한 번 씁니다. $2$의 나가는 공간은 $F$이고 $\zeta : \{0\} \to F$의 상은 $\{0\}$이므로 $V_2 = F$이고, 화살표 $1 \to 2$에는 항등함수가 놓입니다.

$x = (2, 0)$이면 $(2, 2)$, $(0, 2)$, $(0, -2)$로 내려가고, 멈추기 직전의 $(0, 2)$는 $e_2$가 아닙니다. 차원벡터가 $(2, 0)$인 직기약 표현은 없습니다.
:::

:::example[한 점으로 모이는 세 직선]
$1, 2, 3 \to 4$이고 $x = (1, 1, 1, 2)$라 합시다. 허용 순서 $4, 1, 2, 3$을 따라 내려갑니다.

| $t$ | $j_t$ | $x^{[t]}$ |
|---|---|---|
| $1$ | $4$ | $(1, 1, 1, 1)$ |
| $2$ | $1$ | $(0, 1, 1, 1)$ |
| $3$ | $2$ | $(0, 0, 1, 1)$ |
| $4$ | $3$ | $(0, 0, 0, 1)$ |
| $5$ | $4$ | $(0, 0, 0, -1)$ |

$x^{[4]} = e_4$이고 $j_5 = 4$입니다. $Q^{[4]} = Q$의 $\mathsf{S}_4$에 $\mathcal{R}_3^-$, $\mathcal{R}_2^-$, $\mathcal{R}_1^-$를 차례로 쓰면 $3$, $2$, $1$에 $F$가 하나씩 생기고, $4$에서 나가는 세 화살표에 모두 항등함수가 놓입니다. 마지막으로 $\mathcal{R}_4^-$를 씁니다. $\zeta(v) = (v, v, v)$이므로 $V_4 = F^3/F(1, 1, 1)$입니다. 처음 두 표준기저벡터의 상을 기저로 하면 셋째의 상은 $(-1, -1)$이고, 표현은
$$
\begin{pmatrix} 1 \\ 0 \end{pmatrix}, \quad \begin{pmatrix} 0 \\ 1 \end{pmatrix}, \quad \begin{pmatrix} -1 \\ -1 \end{pmatrix}
$$
입니다. 평면에 서로 다른 세 직선이 놓인 표현입니다.
:::

:::example[크로네커 퀴버의 차원벡터가 2, 3 인 표현]
$a, b : 1 \to 2$의 허용 순서 $2, 1$을 따라 $(2, 3)$은 $(2, 1)$, $(0, 1)$, $(0, -1)$로 갑니다. $x^{[2]} = e_2$이고 $j_3 = 2$입니다. $Q^{[2]} = Q$의 $\mathsf{S}_2$에서 출발합니다.

- $\mathcal{R}_1^-$: $1$의 나가는 공간은 $F^2$이고 $V_1 = \{0\}$이므로 새 $V_1 = F^2$입니다. $2 \to 1$인 두 화살표 $a$, $b$는 $1$을 $e_1$, $e_2$로 보냅니다.
- $\mathcal{R}_2^-$: $2$의 나가는 공간은 $F^2 \times F^2$이고 $\zeta(1) = (e_1, e_2)$입니다. $(e_1, 0)$, $(e_2, 0)$, $(0, e_1)$의 상을 몫공간의 기저로 하면 $(0, e_2)$의 상은 첫 기저벡터의 $-1$배입니다.

그래서 두 행렬은
$$
V_a = \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}, \quad V_b = \begin{pmatrix} 0 & -1 \\ 0 & 0 \\ 1 & 0 \end{pmatrix}
$$
입니다.
:::

:::counterexample[끝나지 않는 계산]
크로네커 퀴버에서 $x = (1, 1)$이면 $s_1$과 $s_2$가 모두 $x$를 움직이지 않으므로 2가 끝나지 않습니다. 그렇다고 직기약 표현이 없는 것은 아닙니다. $V_a$가 항등함수이고 $V_b$가 $\lambda \in F$를 곱하는 표현은 모두 직기약 표현이고, $\lambda$가 다르면 동형이 아닙니다. $x = (2, 2)$에서도 끝나지 않습니다.
:::

:::counterexample[음수가 나왔다는 것만으로 있다고 하는 실수]
2가 멈췄다고 해서 직기약 표현이 있는 것은 아닙니다. $1, 2, 3 \to 4$에서 $x = (1, 1, 1, 0)$은 $(1, 1, 1, 3)$, $(2, 1, 1, 3)$, $(2, 2, 1, 3)$, $(2, 2, 2, 3)$으로 갔다가 $4$에서 다시 반사해 $(2, 2, 2, 3)$, 이어서 $(1, 2, 2, 3)$, $(1, 1, 2, 3)$, $(1, 1, 1, 3)$, $(1, 1, 1, 0)$이 됩니다. 다음은 $s_1$이고 $(-1, 1, 1, 0)$에서 멈추는데, 바로 앞은 $e_1$이 아닙니다. 차원벡터가 $(1, 1, 1, 0)$인 표현은 $\mathsf{S}_1 \oplus \mathsf{S}_2 \oplus \mathsf{S}_3$과 동형이므로 직기약 표현이 아닌 것과 맞습니다.
:::

## 확인 질문

:::check[내려갈 때 다른 허용 순서를 쓰면 다른 표현이 나올까요?]
동형인 표현이 나옵니다. 두 순서가 모두 4까지 갔다면, 얻은 두 표현은 차원벡터가 같은 직기약 표현이므로 5에 의해 동형입니다. 고른 기저에 따라 행렬은 다를 수 있습니다.
:::

:::check[올라가는 도중에 차원이 내려갈 때 계산한 벡터와 맞지 않으면 무엇이 잘못된 것일까요?]
계산이 틀린 것입니다. 중간의 표현은 모두 직기약 표현이고 그 차원벡터는 $x^{[t-1]}, \dots, x^{[1]}, x$와 차례로 같아야 합니다. 대개 겹화살표를 하나로 세었거나, 이미 뒤집힌 화살표의 방향을 잊고 나가는 화살표를 잘못 모은 것입니다.
:::
