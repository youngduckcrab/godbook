---
title: 피카르–베시오 확대의 존재
title_en: Existence of Picard–Vessiot Extensions
aliases: [피카르-베시오 확대의 존재, 기본해 행렬의 보편 미분환, existence of Picard-Vessiot extensions]
kind: theorem
field: field-theory
msc: ["12H05"]
level: undergrad
summary: 표수가 0 이고 상수체가 대수적으로 닫힌 미분체 위에서는 모든 선형 미분방정식이 피카르–베시오 확대를 갖는다. 부정원으로 된 행렬이 방정식을 만족하도록 미분을 정한 환을 극대 미분 아이디얼로 나누고 분수체를 취한다.
requires: [derivation-of-a-ring, differential-constants, differential-homomorphism, coordinate-ring-of-invertible-matrices, simple-differential-ring, picard-vessiot-extension, derivations-on-a-rational-function-field, algebraically-closed-field, characteristic-of-a-ring, finitely-generated-algebra, wronskian-over-a-differential-field]
proof: full
sources:
  - ref: singer-differential-galois
    loc: "1.3절, Definition 1.3.2 앞의 구성, p.10; Examples 1.3.3 의 2), p.11"
    checked: original
    note: "출처는 환 S 에 Y′ = AY 로 미분을 주고 극대 미분 아이디얼로 나눈 몫을 만든다. 이 항목은 그 구성을 따르고, 극대 미분 아이디얼이 있는 까닭으로 다항식환의 극대 조건을 쓴다. 예시 '관계를 넣지 않아도 되는 경우'는 출처가 ℂ(x) 위에서 다룬 Y′ = Y 를 상수체 ℂ 위에서 본 것이다."
  - ref: dyckerhoff-inverse-differential-galois
    loc: "2절 Basic Picard-Vessiot theory, Theorem 2.3, p.5"
    checked: original
    note: "(4)와 같은 가정에서의 존재의 진술이다. 출처는 증명을 싣지 않고 다른 책을 가리킨다."
status: reviewed
review_note: "2026-12-30 자기 검토(줄 단위 재독, 인용 번호 대조, 경계값 대입)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분환, 미분체, 미분 확대체, $a'$은 [[derivation-of-a-ring|환의 미분]], $\operatorname{Const}$는 [[differential-constants|미분 상수]], 미분 준동형과 미분 아이디얼은 [[differential-homomorphism|미분체의 준동형]]의 것이다. $k[X, D^{-1}]$과 값 $P(G)$, $GL_n(B)$는 [[coordinate-ring-of-invertible-matrices|가역행렬의 좌표환]], 극대 미분 아이디얼은 [[simple-differential-ring|단순 미분환]], 피카르–베시오 확대와 그것을 생성하는 기본해 행렬은 [[picard-vessiot-extension|피카르–베시오 확대]]의 것이다. $n$은 자연수, $K$는 [[characteristic-of-a-ring|표수]]가 $0$인 미분체, $C = \operatorname{Const}(K)$, $A \in M_{n \times n}(K)$이다.

**행렬 방정식을 따르는 미분.** 아래 (1)에 의해 $K$의 미분을 늘이고 $X' = AX$를 만족하는 $K[X, D^{-1}]$의 미분이 정확히 하나 있다. $K[X, D^{-1}]$에 이 미분을 준 미분환을 $S_A$로 쓴다. $X' = AX$는 모든 $i$, $j$에서 $X_{i,j}' = \sum_{l=1}^{n} a_{i,l}X_{l,j}$라는 뜻이다.

다음이 성립한다.

1. (미분) $k$가 미분체이고(표수는 무엇이어도 된다) $H \in M_{n \times n}(k[X, D^{-1}])$이면, $k$의 미분을 늘이고 모든 $i$, $j$에서 $X_{i,j}' = H_{i,j}$인 $k[X, D^{-1}]$의 미분이 정확히 하나 있다. $S_A$에서 $D' = (a_{1,1} + \cdots + a_{n,n})D$이다.
2. (해를 대입하기) $R$이 $K$를 미분 부분환으로 갖는 미분환이고 $G \in GL_n(R)$이 $G' = AG$를 만족하면, $P$를 $P(G)$로 보내는 함수 $S_A \to R$은 미분 준동형이다. 그 핵 $\{P \in S_A : P(G) = 0\}$은 진아이디얼인 미분 아이디얼이다.
3. (극대 미분 아이디얼에서 확대로) $C$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $M$이 $S_A$의 극대 미분 아이디얼이면, $K$ 위의 $Y' = AY$의 피카르–베시오 확대 $E$와 그것을 생성하는 기본해 행렬 $F$로서 $M = \{P \in S_A : P(F) = 0\}$인 것이 있다.
4. (존재) $C$가 대수적으로 닫힌 체이면 $K$ 위의 $Y' = AY$의 피카르–베시오 확대가 있다.
:::

:::english
Let $n$ be a natural number, $K$ a differential field of characteristic $0$, $C = \operatorname{Const}(K)$ and $A \in M_{n \times n}(K)$.

**The derivation following the matrix equation.** By (1) below there is exactly one derivation of $K[X, D^{-1}]$ extending that of $K$ and satisfying $X' = AX$. The ring $K[X, D^{-1}]$ with this derivation is the differential ring $S_A$. Here $X' = AX$ means $X_{i,j}' = \sum_{l=1}^{n} a_{i,l}X_{l,j}$ for all $i$, $j$.

The following hold.

1. (The derivation) If $k$ is a differential field (of any characteristic) and $H \in M_{n \times n}(k[X, D^{-1}])$, there is exactly one derivation of $k[X, D^{-1}]$ extending that of $k$ with $X_{i,j}' = H_{i,j}$ for all $i$, $j$. In $S_A$ we have $D' = (a_{1,1} + \cdots + a_{n,n})D$.
2. (Substituting a solution) If $R$ is a differential ring having $K$ as a differential subring and $G \in GL_n(R)$ satisfies $G' = AG$, the function $S_A \to R$ sending $P$ to $P(G)$ is a differential homomorphism. Its kernel $\{P \in S_A : P(G) = 0\}$ is a differential ideal and a proper ideal.
3. (From a maximal differential ideal to an extension) If $C$ is algebraically closed and $M$ is a maximal differential ideal of $S_A$, there are a Picard–Vessiot extension $E$ of $K$ for $Y' = AY$ and a fundamental solution matrix $F$ generating it with $M = \{P \in S_A : P(F) = 0\}$.
4. (Existence) If $C$ is algebraically closed, there is a Picard–Vessiot extension of $K$ for $Y' = AY$.
:::

## 직관

근이 없는 체에서 다항식의 근을 만들 때 크로네커는 부정원 $X$를 근이라고 선언하고, 그 선언에서 따라 나오는 관계로 다항식환을 나눴습니다. 여기서도 같습니다. 부정원으로 된 행렬 $X$를 해라고 선언하면 $X' = AX$로 미분이 정해집니다. 그것이 $S_A$입니다.

$S_A$에는 관계가 너무 적습니다. 해의 성분 사이에 실제로 있을 수 있는 관계를 넣지 않으면, 그 관계를 나타내는 식이 새 상수로 남습니다. 그래서 모순 없이 넣을 수 있는 관계를 최대로 넣습니다. 극대 미분 아이디얼로 나누는 것이 그 일입니다. 퍼즐을 맞출 때 더 끼울 조각이 없을 때까지 끼우는 것과 같습니다.

관계를 최대로 넣으면 남은 환은 단순 미분환이고, [[simple-differential-ring|단순 미분환]]의 (3)이 새 상수가 없다는 것을 보장합니다.

## 증명

:::idea
$S_A$는 체 위의 유한생성 대수이므로 극대 조건을 갖고, 따라서 극대 미분 아이디얼 $M$이 있다. $S_A/M$은 단순하므로 정역이고 그 분수체에 새 상수가 없다. 마지막으로 분수체 안의 $K$의 복사본을 $K$ 자신으로 바꾼다.
:::

:::hint
$S_A/M$에서 $X$의 상은 어떤 방정식을 만족하고, 왜 가역인가요?
:::

:::proof
**1.** $\lambda : k[X] \to k[X, D^{-1}]$을 포함 함수라 하자. 환의 미분의 (4)에 의해, $c \in k$를 $c'$으로, $X_{i,j}$를 $H_{i,j}$로 보내는, $\lambda$를 따르는 미분 $k[X] \to k[X, D^{-1}]$이 정확히 하나 있다. 환의 미분의 (6)의 (i)을 항등함수 $k[X, D^{-1}] \to k[X, D^{-1}]$에 쓰면 이것은 $k[X, D^{-1}]$의 미분으로 한 가지로 늘어난다. $S_A$에서 $X' = AX$이므로 [[wronskian-over-a-differential-field|미분체의 론스키안]]의 (2)의 (ii)에 의해 $D' = (a_{1,1} + \cdots + a_{n,n})D$이다.

**2.** $P$를 $P(G)$로 보내는 함수 $\theta$는 가역행렬의 좌표환의 (1)의 환 준동형이다. $c \in K$이면 $\theta(c') = c' = \theta(c)'$이고,
$$
\begin{aligned}
\theta(X') &= \theta(AX) = AG \\
&= G' = \theta(X)'
\end{aligned}
$$
이다. 여기서 행렬의 등식은 성분마다의 등식이다. 미분체의 준동형의 (1)의 (iv)에 의해 $\theta(P') = \theta(P)'$인 $P$ 전체는 $K$와 모든 $X_{i,j}$를 원소로 갖는 부분환이고 $D^{-1}$도 원소로 가지므로 $S_A$이다. 핵은 미분체의 준동형의 (3)의 (ii)에 의해 진아이디얼인 미분 아이디얼이다.

**3.** $R = S_A/M$이라 하고 $\pi : S_A \to R$을 표준 준동형이라 하자. $M$이 진아이디얼이므로 $\pi$는 $K$에서 단사이고, $\pi(K)$는 $\pi(C)$를 상수체로 갖는 표수가 $0$인 미분체이다. $\pi(C)$는 $C$와 동형이므로 대수적으로 닫혀 있다(대수적으로 닫힌 체의 (2)의 (iv)). 단순 미분환의 (4)의 (i)에 의해 $R$은 단순 미분환이고, $\pi(K)$-대수로 유한생성이다([[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 (3)의 (i)). 따라서 단순 미분환의 (3)에 의해 $R$은 정역이고, 그 분수체를 $E_0$이라 하면 $\operatorname{Const}(E_0) = \pi(C)$이다.

$F_0 = \pi(X)$로 두면 $F_0' = \pi(A)F_0$이고 $\det F_0 = \pi(D)$는 $R$의 가역원이다. $R$은 $\pi(K)$, $F_0$의 성분, $\pi(D)^{-1}$로 생성되므로 $E_0 = \pi(K)(F_0)$이다.

[[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (2)를 $\pi : K \to E_0$에 쓰면, $K$를 부분체로 갖는 체 $E$와 환 동형사상 $g : E_0 \to E$로서 모든 $a \in K$에서 $g(\pi(a)) = a$인 것이 있다. $E$에 $g(x)$를 $g(x')$으로 보내는 미분을 주면 $g$는 미분 동형사상이다. $a \in K$이면 $E$에서의 $a$의 미분은 $g(\pi(a)') = g(\pi(a')) = a'$이므로 $E$는 $K$의 미분 확대체이다. $F = g(F_0)$로 두면 $F' = AF$, $E = K(F)$, $\operatorname{Const}(E) = g(\pi(C)) = C$이고, $F$는 가역이다. 따라서 $E$는 $K$ 위의 $Y' = AY$의 피카르–베시오 확대이고 $F$가 이것을 생성한다. $g \circ \pi$는 $K$의 원소를 고정하고 $X$를 $F$로 보내므로 $P$를 $P(F)$로 보내는 함수이고, $g$가 단사이므로 $P(F) = 0$인 것은 정확히 $P \in M$일 때이다.

**4.** 가역행렬의 좌표환의 (4)에 의해 $S_A$는 극대 조건을 가지므로, 단순 미분환의 (4)의 (ii)에 의해 극대 미분 아이디얼 $M$이 있다. (3)을 쓴다.
:::

## 예시와 반례

:::example[관계를 넣지 않아도 되는 경우]
$K = \mathbb{C}$에 값이 모두 $0$인 미분을 주고 $n = 1$, $A = \begin{pmatrix} 1 \end{pmatrix}$이라 합시다. $S_A = \mathbb{C}[X, X^{-1}]$이고 $(X^k)' = kX^k$입니다. $\{0\}$이 아닌 미분 아이디얼 $J$에서 항의 수가 가장 적은 $0$이 아닌 원소 $f$를 잡고 $X$의 거듭제곱을 곱해 상수항이 $1$이 되게 합시다. $f' \in J$는 상수항이 없어 항이 더 적으므로 $f' = 0$이고, 따라서 $f = 1$입니다. 곧 $\{0\}$이 극대 미분 아이디얼이고, $E = \mathbb{C}(X)$가 $y' = y$의 피카르–베시오 확대입니다.
:::

:::example[관계를 넣어야 하는 경우]
같은 $K = \mathbb{C}$에서 $A = \begin{pmatrix} 0 \end{pmatrix}$이면 $S_A = \mathbb{C}[X, X^{-1}]$의 미분은 모두 $0$입니다. 모든 아이디얼이 미분 아이디얼이므로 극대 미분 아이디얼은 극대 아이디얼이고, $X - c$($c \ne 0$)로 생성됩니다. 나누면 $E = \mathbb{C}$이고 $F = \begin{pmatrix} c \end{pmatrix}$입니다. 나누지 않고 분수체 $\mathbb{C}(X)$를 취하면 $X$가 새 상수로 남습니다.
:::

:::counterexample[극대 아이디얼이 아닌 극대 미분 아이디얼]
첫째 예에서 $\{0\}$은 $S_A = \mathbb{C}[X, X^{-1}]$의 극대 미분 아이디얼이지만 극대 아이디얼은 아닙니다. $X - 1$로 생성한 아이디얼은 진아이디얼이지만 $(X - 1)' = X$이고 $X$는 가역원이므로 미분 아이디얼이 아닙니다.
:::

## 확인 질문

:::check[(3)에서 만든 확대는 극대 미분 아이디얼의 선택에 따라 달라지는가?]
둘째 예에서 $c$를 바꾸면 $M$과 $F$는 달라지지만 체 $E$는 모두 $\mathbb{C}$입니다. 이 항목이 증명하는 것은 확대가 있다는 것까지이고, 서로 다른 $M$에서 나온 확대를 비교하는 일은 다루지 않습니다.
:::

:::check[S_A 의 분수체를 바로 취하면 왜 안 되는가?]
상수가 새로 생길 수 있기 때문입니다. 둘째 예가 그렇습니다. 피카르–베시오 확대는 상수체가 $C$여야 합니다.
:::
