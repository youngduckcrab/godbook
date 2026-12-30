---
title: 피카르–베시오 확대
title_en: Picard–Vessiot Extensions
aliases: [피카르-베시오 확대, PV 확대, 피카르–베시오 체, Picard-Vessiot extension, Picard-Vessiot field]
kind: definition
field: field-theory
msc: ["12H05", "34M15"]
level: undergrad
summary: 선형 미분방정식의 해를 모두 붙이고 그 밖의 것은 붙이지 않되 새 상수도 생기지 않는 미분 확대체를 피카르–베시오 확대라 한다. 기본해 행렬을 어느 것으로 잡아도 같은 체이고, 중간 미분체 위에서도 피카르–베시오 확대이다. 한 함수에 대한 고계 방정식은 론스키 행렬로 옮긴다.
requires: [derivation-of-a-ring, differential-constants, derivations-on-a-rational-function-field, wronskian-over-a-differential-field, characteristic-of-a-ring, invertible-matrix-over-a-domain]
proof: full
sources:
  - ref: dyckerhoff-inverse-differential-galois
    loc: "2절 Basic Picard-Vessiot theory, Definition 2.1 앞의 정의, p.4"
    checked: original
    note: "출처의 피카르–베시오 확대의 두 조건 (1), (2)가 이 항목의 정의이다."
  - ref: singer-differential-galois
    loc: "1.3절, Definition 1.3.2 와 그 뒤의 문단, pp.10–11"
    checked: original
    note: "출처는 단순한 미분환을 먼저 정의하고 그 분수체를 PV-field 라 한다. 상수체가 대수적으로 닫혀 있으면 그것이 기본해 행렬의 성분으로 생성되고 상수체가 같다는 조건과 같은 말이라고 적고, 증명은 다른 책을 가리킨다."
  - ref: acosta-humanez-blazquez-sanz-rational-potentials
    loc: "1.1절 Picard-Vessiot theory, p.4"
    checked: original
    note: "출처는 ℂ(x) 위의 이계 방정식에서 해의 기본계 y₁, y₂ 와 그 미분을 붙인 체를 쓴다. (4)의 n = 2 인 경우의 꼴이다."
status: reviewed
review_note: "2026-12-30 자기 검토(줄 단위 재독, 인용 번호 대조, 경계값 대입)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체, 미분 부분체, 미분 확대체, $a'$은 [[derivation-of-a-ring|환의 미분]]의 것이고, $\operatorname{Const}$는 [[differential-constants|미분 상수]]의 것이다. 해와 기본해 행렬은 [[wronskian-over-a-differential-field|미분체의 론스키안]], 원소를 붙인 체는 [[derivations-on-a-rational-function-field|유리함수체의 미분]], $GL_n$은 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]], 표수는 [[characteristic-of-a-ring|환의 표수]]의 것이다. $n$은 자연수, $K$는 표수가 $0$인 미분체, $C = \operatorname{Const}(K)$, $A \in M_{n \times n}(K)$이다.

**행렬의 성분을 붙인 체.** $E$가 $K$의 확대체이고 $F$가 성분이 $F_{i,j}$인 $M_{n \times n}(E)$의 원소일 때, $K$에 $n^2$개의 성분 $F_{i,j}$를 모두 붙인 체를 $K(F)$로 쓴다.

**피카르–베시오 확대.** $K$의 미분 확대체 $E$가 다음 두 조건을 만족할 때 $E$를 $K$ 위의 $Y' = AY$의 **피카르–베시오 확대**(Picard–Vessiot extension)라 한다.

- (가) $E$ 안의 $Y' = AY$의 기본해 행렬 $F$가 있어 $E = K(F)$이다.
- (나) $\operatorname{Const}(E) = C$이다.

이때 $F$를 $E$를 **생성하는 기본해 행렬**이라 한다.

다음이 성립한다.

1. (미분에 닫혀 있다) $L$이 $K$의 미분 확대체이고 $F \in GL_n(L)$이 $F' = AF$를 만족하면 $K(F)$는 $L$의 미분 부분체이다. $\operatorname{Const}(L) = C$이면 $K(F)$는 $K$ 위의 $Y' = AY$의 피카르–베시오 확대이다.
2. (기본해 행렬 바꾸기) $E$가 $K$ 위의 $Y' = AY$의 피카르–베시오 확대이고 $F$가 $E$를 생성하는 기본해 행렬이라 하자. $E$ 안의 $Y' = AY$의 기본해 행렬은 정확히 $Fg$($g \in GL_n(C)$)이고, 그 모두가 $E$를 생성한다.
3. (중간 미분체) $E$가 (2)의 것이고 $L$이 $K \subseteq L$인 $E$의 미분 부분체이면, $E$는 $L$ 위의 $Y' = AY$의 피카르–베시오 확대이고 $\operatorname{Const}(L) = C$이다.
4. ($n$계 방정식) $a_0, \dots, a_{n-1} \in K$이고 $A$가 다음 행렬이라 하자.
   $$
   \begin{pmatrix}
   0 & 1 & & \\
   & \ddots & \ddots & \\
   & & 0 & 1 \\
   -a_0 & -a_1 & \cdots & -a_{n-1}
   \end{pmatrix}
   $$
   $n = 1$이면 $A = \begin{pmatrix} -a_0 \end{pmatrix}$이다. $E$가 $\operatorname{Const}(E) = C$인 $K$의 미분 확대체이면, $E$가 $K$ 위의 $Y' = AY$의 피카르–베시오 확대인 것은 정확히, $C$ 위의 벡터공간
   $$
   \begin{aligned}
   &W = \{y \in E : \\
   &\quad y^{(n)} + a_{n-1}y^{(n-1)} \\
   &\qquad + \cdots + a_0y = 0\}
   \end{aligned}
   $$
   의 차원이 $n$이고, $W$의 기저 $y_1, \dots, y_n$이 있어 $E$가 $K$에 모든 $y_k^{(j)}$($1 \le k \le n$, $0 \le j \le n - 1$)를 붙인 체일 때이다.
:::

:::english
Let $n$ be a natural number, $K$ a differential field of characteristic $0$, $C = \operatorname{Const}(K)$ and $A \in M_{n \times n}(K)$.

**Adjoining the entries of a matrix.** If $E$ is an extension field of $K$ and $F \in M_{n \times n}(E)$ has entries $F_{i,j}$, write $K(F)$ for the field obtained by adjoining all $n^2$ entries $F_{i,j}$ to $K$.

**Picard–Vessiot extensions.** A differential extension field $E$ of $K$ is a **Picard–Vessiot extension** of $K$ for $Y' = AY$ if it satisfies the following two conditions.

- (a) There is a fundamental solution matrix $F$ of $Y' = AY$ in $E$ with $E = K(F)$.
- (b) $\operatorname{Const}(E) = C$.

In this case $F$ is called a fundamental solution matrix **generating** $E$.

The following hold.

1. (Closed under the derivation) If $L$ is a differential extension field of $K$ and $F \in GL_n(L)$ satisfies $F' = AF$, then $K(F)$ is a differential subfield of $L$. If $\operatorname{Const}(L) = C$, then $K(F)$ is a Picard–Vessiot extension of $K$ for $Y' = AY$.
2. (Changing the fundamental solution matrix) Let $E$ be a Picard–Vessiot extension of $K$ for $Y' = AY$ and $F$ a fundamental solution matrix generating $E$. The fundamental solution matrices of $Y' = AY$ in $E$ are exactly the matrices $Fg$ with $g \in GL_n(C)$, and each of them generates $E$.
3. (Intermediate differential fields) If $E$ is as in (2) and $L$ is a differential subfield of $E$ with $K \subseteq L$, then $E$ is a Picard–Vessiot extension of $L$ for $Y' = AY$ and $\operatorname{Const}(L) = C$.
4. (Equations of order $n$) Let $a_0, \dots, a_{n-1} \in K$ and let $A$ be the following matrix.
   $$
   \begin{pmatrix}
   0 & 1 & & \\
   & \ddots & \ddots & \\
   & & 0 & 1 \\
   -a_0 & -a_1 & \cdots & -a_{n-1}
   \end{pmatrix}
   $$
   For $n = 1$, $A = \begin{pmatrix} -a_0 \end{pmatrix}$. If $E$ is a differential extension field of $K$ with $\operatorname{Const}(E) = C$, then $E$ is a Picard–Vessiot extension of $K$ for $Y' = AY$ if and only if the vector space
   $$
   \begin{aligned}
   &W = \{y \in E : \\
   &\quad y^{(n)} + a_{n-1}y^{(n-1)} \\
   &\qquad + \cdots + a_0y = 0\}
   \end{aligned}
   $$
   over $C$ has dimension $n$ and has a basis $y_1, \dots, y_n$ such that $E$ is obtained from $K$ by adjoining all $y_k^{(j)}$ ($1 \le k \le n$, $0 \le j \le n - 1$).
:::

## 직관

다항식의 근을 다룰 때는 근을 모두 담은 가장 작은 체, 곧 분해체를 만들었습니다. 피카르–베시오 확대는 선형 미분방정식의 분해체입니다. 조건 (가)는 해를 충분히 많이, 그리고 해만 붙였다는 뜻입니다.

조건 (나)는 다항식 때에는 없던 것입니다. 저울에 물건을 달기 전에 영점을 맞추는 일에 비유할 수 있습니다. 해를 붙이다가 상수가 새로 생기면, 해에 새 상수를 곱한 것도 해가 되어 해가 쓸데없이 늘어납니다. 상수가 그대로여야 해 전체가 $C$ 위의 $n$차원 공간으로 고정됩니다.

(2)에 의해 피카르–베시오 확대는 기본해 행렬을 어느 것으로 잡는지에 달려 있지 않습니다. 다항식의 근에 번호를 붙이는 순서가 분해체를 바꾸지 않는 것과 같습니다.

## 증명

:::idea
모두 [[wronskian-over-a-differential-field|미분체의 론스키안]]의 (4)와 (5)에서 나온다. $F' = AF$의 오른쪽 성분이 이미 $K(F)$에 있으므로 $K(F)$는 미분에 닫혀 있다.
:::

:::hint
$F$와 $F_1$이 둘 다 기본해 행렬이면 $g = F^{-1}F_1$의 미분은 무엇인가요?
:::

:::proof
**1.** $F' = AF$의 성분은 $F$의 성분의 $K$-일차결합이므로 $K(F)$에 속한다. [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (5)의 (ii)에 의해 $K(F)$는 미분 부분체이다. $\operatorname{Const}(L) = C$이면
$$
C \subseteq \operatorname{Const}(K(F)) \subseteq \operatorname{Const}(L) = C
$$
이다. $\det F \ne 0$은 $K(F)$의 원소이므로 $F$는 $K(F)$ 위에서도 가역이고, 따라서 $K(F)$ 안의 기본해 행렬이다.

**2.** $\operatorname{Const}(E) = C$이므로 미분체의 론스키안의 (4)의 (iii)을 $E$에 쓰면, $E$ 안의 기본해 행렬은 정확히 $Fg$($g \in GL_n(C)$)이다. $C \subseteq K$이므로 $Fg$의 성분은 $K(F)$에 속하고, $F = (Fg)g^{-1}$의 성분은 $K(Fg)$에 속한다. 따라서 $K(Fg) = K(F) = E$이다.

**3.** $F$는 $E$ 안의 $Y' = AY$의 기본해 행렬이고 $A \in M_{n \times n}(L)$이다. $E = K(F) \subseteq L(F) \subseteq E$이므로 $E = L(F)$이다. $C \subseteq \operatorname{Const}(L) \subseteq \operatorname{Const}(E) = C$이므로 $\operatorname{Const}(L) = C = \operatorname{Const}(E)$이다.

**4.** $v = (v_1, \dots, v_n) \in E^n$이 $v' = Av$를 만족하는 것은 정확히 $1 \le j \le n - 1$에서 $v_{j+1} = v_j'$이고 $v_1 \in W$일 때이다. 곧 해는 정확히 $y \in W$에 대한 $(y, y', \dots, y^{(n-1)})$이다. 따라서 $F \in M_{n \times n}(E)$가 $F' = AF$를 만족하는 것은 정확히 $F$의 $(j, k)$ 성분이 $y_k^{(j-1)}$인 $y_1, \dots, y_n \in W$가 있을 때이고, 이때 $\det F = \operatorname{Wr}(y_1, \dots, y_n)$이다. 론스키안의 (5)의 (ii)에 의해 $F$가 가역인 것은 정확히 $y_1, \dots, y_n$이 $W$의 $C$ 위의 기저일 때이다. 이제 두 조건은 "$E = K(F)$인 기본해 행렬 $F$가 있다"를 $F$의 성분으로 적은 것과 같다.
:::

## 예시와 반례

:::example[해가 이미 밑체에 있을 때]
$A = O$이면 $I_n$이 기본해 행렬이고 $K(I_n) = K$입니다. 따라서 $K$ 자신이 $K$ 위의 $Y' = OY$의 피카르–베시오 확대입니다. 미분이 모두 $0$인 체 $K$에서는 $C = K$입니다.
:::

:::example[계수가 상수인 방정식을 푸는 두 가지 방법]
$K = \mathbb{Q}$에 값이 모두 $0$인 미분을 주고 방정식 $y' = y$를 생각합시다. $K$ 위의 $t$의 유리함수체 $\mathbb{Q}(t)$에 $t' = t$인 미분을 주면 $E = \mathbb{Q}(t)$는 (가)를 만족합니다. (나)도 성립합니다. $f \in \mathbb{Q}(t)$가 $0$이 아니고 $f' = 0$이라 합시다. $f = p(t)q(t)^{-1}$이고 $p, q \in \mathbb{Q}[X]$는 서로소라 하면, $p(t)'q(t) = p(t)q(t)'$입니다. $p(t)'$은 $p$의 $X^k$의 계수를 $k$배 한 다항식의 $t$에서의 값이므로 차수가 늘지 않습니다. $p$가 이 다항식을 나누므로 $p(t)' = m\,p(t)$인 유리수 $m$이 있고, 계수를 비교하면 $p = \alpha X^m$입니다. 같은 까닭으로 $q$도 $\beta X^l$의 꼴이고, 등식에서 $m = l$입니다. 둘이 서로소이므로 $m = l = 0$이고 $f \in \mathbb{Q}$입니다.
:::

:::counterexample[새 상수가 생기는 확대]
$K$가 미분체이고 $y' = y$의 해를 두 번 붙인다고 합시다. $K$ 위의 $t$, $u$의 유리함수체 $E = K(t, u)$에 $t' = t$, $u' = u$인 미분을 주면 $t$는 $1 \times 1$ 기본해 행렬이지만 $K(t) \ne E$입니다. 또 $\left(\dfrac{u}{t}\right)' = 0$이고 $\dfrac{u}{t} \notin K$이므로 (나)가 깨집니다. $E$는 $y' = y$의 피카르–베시오 확대가 아닙니다.
:::

## 확인 질문

:::check[E 가 K 위의 Y' = AY 의 피카르–베시오 확대이면 E 는 유한 확대인가?]
그렇지 않을 수 있습니다. $n^2$개의 원소로 생성되는 체이지만 그 원소가 $K$ 위에서 초월적일 수 있습니다. 위의 $\mathbb{Q}(t)$가 그런 예입니다.
:::

:::check[Y' = AY 와 Y' = A₁Y 의 피카르–베시오 확대가 같은 체일 수 있는가?]
있습니다. 예컨대 $1 \times 1$ 방정식 $y' = y$와 $y' = 2y$를 생각하면, $t' = t$일 때 $\left(t^2\right)' = 2t^2$이므로 뒤의 방정식의 해는 앞의 방정식의 확대에 있습니다. 다만 $K(t^2) \ne K(t)$일 수 있습니다. $y' = -y$는 해가 $t^{-1}$이고 $K(t^{-1}) = K(t)$이므로 두 확대가 같습니다.
:::
