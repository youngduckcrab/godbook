---
title: 행렬 지수가 전사인 군과 아닌 군
title_en: When Is the Exponential Map Onto?
aliases: [지수 사상의 전사성, 행렬 지수의 상, surjectivity of the exponential map, image of the exponential map]
kind: proposition
field: lie-groups
msc: ["22E15", "15A16"]
level: undergrad
summary: U(n), SU(n), SO(2), SO(3), 하이젠베르크 군의 모든 원소는 리 대수의 원소 하나의 지수이다. SL₂(ℝ) 와 SL₂(ℂ) 는 연결이지만 그렇지 않다.
proof: full
requires: [closed-matrix-group, lie-algebra-of-a-matrix-group, matrix-exponential, injective-surjective-bijective, matrix-group-examples, unitary-groups-are-path-connected, lie-algebras-of-classical-groups, rotation-group, lie-algebra-examples, euler-rotation-theorem, complex-matrix-exponential-laws, identity-component-and-exponentials, components-of-real-general-linear-group, complex-linear-groups-are-path-connected]
sources:
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 7절 The Exponential Mapping의 첫 설명 (p.44); 10절 Exercises, Exercises 15–18 (p.52)"
    checked: original
    note: "출처는 지수 사상이 일반적으로 단사도 전사도 아니라고 적는다. Exercise 18 이 (1)의 U(n), Exercise 17 이 (6)의 하이젠베르크 군이다. Exercise 15 는 SL(2;ℝ) 에서 지수의 상이 대각합이 −2 보다 큰 행렬과 −I 로 이루어진다는 것을 고윳값으로 보이라는 문제이다. (4)는 대각합이 −2 이상이라는 것까지만, B² = (tr B)B − I 로 보인다. Exercise 15 의 물음 가운데 −I 가 상에 든다는 것은 예시 '−1배 행렬은 지수이다' 와, 고윳값이 겹치는 행렬의 경우는 예시 '대각합이 −2인데 지수가 아닌 실행렬' 과 겹친다. Exercise 16 은 GL(n; ℂ) 에서 지수의 상이 조밀함을 보이라는 문제이다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "1.3절 Exponential map and adjoint representation, Remark 1.33 앞의 문단 (p.15); 2.2절 Bi–invariant metrics, Theorem 2.20과 증명, Exercise 2.21 (p.35)"
    checked: original
    note: "출처는 SL(2, ℝ) 를 지수 사상이 전사가 아닌 예로 든다((4)). Theorem 2.20 은 콤팩트한 리 군의 지수 사상이 전사라는 것인데 연결이라는 말이 진술에 적혀 있지 않다. (1)과 (2)는 그 정리를 쓰지 않고 대각화와 회전축으로 보인다."
  - ref: etingof-lie-groups
    loc: "44.1절 Maximal tori in connected compact Lie groups, Corollary 44.4, Exercise 44.5 (p.226)"
    checked: original
    note: "Exercise 44.5 는 SL₂(ℂ) 에서 지수 사상이 전사인지 묻는다. (5)가 그 답이다. Corollary 44.4 는 복소 반단순 리 대수의 콤팩트형을 리 대수로 갖는 연결인 콤팩트 군에서 전사라는 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이며, $G$는 $F$ 위의 $n \times n$ [[closed-matrix-group|닫힌 행렬군]]이다. $\operatorname{Lie}(G)$는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]], $\exp$는 [[matrix-exponential|행렬 지수]]의 것이다. $X \in \operatorname{Lie}(G)$에서의 값이 $\exp(X)$인 함수 $\operatorname{Lie}(G) \to G$를 $\exp_G$로 쓴다.

1. (유니터리 군) $G$가 $\operatorname{U}(n)$이거나 $\operatorname{SU}(n)$이면 $\exp_G$는 [[injective-surjective-bijective|전사]]이다.
2. (작은 회전군) $G$가 $\operatorname{SO}(1)$, $\operatorname{SO}(2)$, $\operatorname{SO}(3)$ 가운데 하나이면 $\exp_G$는 전사이다.
3. (전사이기 위한 조건) $A \in G$가 $\exp_G$의 값이면 $B^2 = A$인 $B \in G$가 있다. $\exp_G$가 전사이면 $G$는 연결이다. 따라서 $G$가 $\operatorname{O}(n)$이거나 $GL_n(\mathbb{R})$이면 $\exp_G$는 전사가 아니다.
4. (실수 위의 SL₂) $X \in \mathfrak{sl}_2(\mathbb{R})$이면 $\operatorname{tr} \exp(X) \ge -2$이다. 따라서 $SL_2(\mathbb{R})$는 연결이지만 $\exp_{SL_2(\mathbb{R})}$는 전사가 아니고, $\begin{pmatrix} -2 & 0 \\ 0 & -\frac{1}{2} \end{pmatrix}$은 그 값이 아니다.
5. (복소수 위의 SL₂) $A = \begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix}$이라 하자. $B^2 = A$인 $B \in SL_2(\mathbb{C})$는 없다. 따라서 $SL_2(\mathbb{C})$는 연결이지만 $\exp_{SL_2(\mathbb{C})}$는 전사가 아니다. $A$는 $\mathfrak{sl}_2(\mathbb{C})$에 들지 않는 행렬 $\begin{pmatrix} \pi i & -1 \\ 0 & \pi i \end{pmatrix}$의 지수이다.
6. (하이젠베르크 군) $G$가 [[matrix-group-examples|닫힌 행렬군인 것과 아닌 것]]의 하이젠베르크 군 $\operatorname{Heis}$이면 $\exp_G$는 전단사이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$, let $n$ be a natural number and let $G$ be an $n \times n$ closed matrix group over $F$. Write $\exp_G$ for the function $\operatorname{Lie}(G) \to G$ whose value at $X$ is $\exp(X)$.

1. (Unitary groups) If $G$ is $\operatorname{U}(n)$ or $\operatorname{SU}(n)$, then $\exp_G$ is onto.
2. (Small rotation groups) If $G$ is one of $\operatorname{SO}(1)$, $\operatorname{SO}(2)$, $\operatorname{SO}(3)$, then $\exp_G$ is onto.
3. (Necessary conditions) If $A \in G$ is a value of $\exp_G$, then there is $B \in G$ with $B^2 = A$. If $\exp_G$ is onto then $G$ is connected. Hence $\exp_G$ is not onto if $G$ is $\operatorname{O}(n)$ or $GL_n(\mathbb{R})$.
4. ($SL_2$ over the reals) If $X \in \mathfrak{sl}_2(\mathbb{R})$ then $\operatorname{tr} \exp(X) \ge -2$. Hence $\exp_{SL_2(\mathbb{R})}$ is not onto although $SL_2(\mathbb{R})$ is connected, and $\begin{pmatrix} -2 & 0 \\ 0 & -\frac{1}{2} \end{pmatrix}$ is not one of its values.
5. ($SL_2$ over the complex numbers) Let $A = \begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix}$. There is no $B \in SL_2(\mathbb{C})$ with $B^2 = A$. Hence $\exp_{SL_2(\mathbb{C})}$ is not onto although $SL_2(\mathbb{C})$ is connected. The matrix $A$ is the exponential of $\begin{pmatrix} \pi i & -1 \\ 0 & \pi i \end{pmatrix}$, which is not in $\mathfrak{sl}_2(\mathbb{C})$.
6. (Heisenberg group) If $G$ is the Heisenberg group $\operatorname{Heis}$, then $\exp_G$ is a bijection.
:::

## 직관

당구공을 한 번 쳐서 갈 수 있는 자리와 여러 번 쳐서 갈 수 있는 자리는 다를 수 있습니다. 앞의 정리는 연결인 군에서 여러 번 치면 어디든 간다고 했습니다. 이 항목은 한 번으로 충분한 군이 어느 것인지를 묻습니다.

회전은 한 번이면 됩니다. 3차원에서는 어떤 회전이든 축 하나를 찾을 수 있고, 그 축 둘레로 한 번에 돌리면 됩니다. 유니터리 행렬도 알맞은 기저에서 보면 좌표마다 따로 도는 회전이어서 마찬가지입니다.

한 번으로 안 되는 자리는 제곱근으로 알아봅니다. $A$에 한 번에 갈 수 있다면 같은 방향으로 절반만 간 자리 $B$가 있고 $B^2 = A$입니다. 그러므로 군 안에 제곱근이 없는 원소에는 한 번에 갈 수 없습니다. $\begin{pmatrix} -2 & 0 \\ 0 & -\frac{1}{2} \end{pmatrix}$은 두 방향을 모두 뒤집으면서 한쪽은 늘리고 한쪽은 줄입니다. 뒤집는 것은 반 바퀴 도는 것인데, 반 바퀴를 도는 동안 두 방향이 섞이므로 한쪽은 늘리고 한쪽은 줄이는 일을 같은 방향의 움직임으로 함께 할 수 없습니다.

## 증명

:::idea
(1)과 (2)는 이미 알고 있는 꼴, 곧 대각화와 회전축을 지수로 다시 쓴다. (3)–(5)는 $\exp(X) = \exp(\frac{1}{2}X)^2$에서 시작한다. $2 \times 2$ 행렬 $B$의 행렬식이 $1$이면 $B^2 = (\operatorname{tr} B)B - I_2$이므로 제곱이 될 수 있는 행렬이 제한된다.
:::

:::hint
$B = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$의 제곱을 계산하고 $ad - bc = 1$을 써서 $B^2 = (a + d)B - I_2$임을 확인하라. 양쪽의 대각합은 얼마인가?
:::

:::proof
**(1)의 증명.** $c_1, \dots, c_n \in \mathbb{C}$이면 $0$ 이상인 정수 $m$에서 $\operatorname{diag}(c_1, \dots, c_n)^m = \operatorname{diag}(c_1^m, \dots, c_n^m)$이므로, 행렬 지수의 정의에 의해
$$
\begin{aligned}
&\exp(\operatorname{diag}(c_1, \dots, c_n)) \\
&\quad = \operatorname{diag}(\exp(c_1), \dots, \exp(c_n))
\end{aligned}
$$
이다. $A \in \operatorname{U}(n)$이라 하고, [[unitary-groups-are-path-connected|유니터리 군의 경로연결성]]의 (1)의 $V$와 $\theta_1, \dots, \theta_n$을 잡자. $D = \operatorname{diag}(i\theta_1, \dots, i\theta_n)$과 $X = VDV^*$로 두면 $V^* = V^{-1}$이므로 행렬 지수의 (7)에 의해 $\exp(X) = V\exp(D)V^* = A$이다. $D^* = -D$이므로 $X^* = VD^*V^* = -X$이고 $X \in \mathfrak{u}(n)$이다. [[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 (4)에 의해 $\mathfrak{u}(n) = \operatorname{Lie}(\operatorname{U}(n))$이다. $A \in \operatorname{SU}(n)$이면 유니터리 군의 경로연결성의 (2)에 의해 $\theta_1 + \cdots + \theta_n = 0$으로 잡을 수 있고, 이때 $\operatorname{tr} X = \operatorname{tr} D = 0$이므로 $X \in \mathfrak{su}(n) = \operatorname{Lie}(\operatorname{SU}(n))$이다.

**(2)의 증명.** $\operatorname{SO}(1) = \{(1)\}$이고 $\exp(O) = (1)$이다. $\operatorname{SO}(2)$의 원소는 $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$ 꼴이고([[rotation-group|직교군과 회전군]]의 (4)), [[lie-algebra-examples|행렬군의 리 대수의 예]]의 (3)에 의해 $\mathfrak{so}(2)$의 원소의 지수이다. $\operatorname{SO}(3)$의 원소는 [[euler-rotation-theorem|오일러의 회전축 정리]]의 (2)에 의해 단위벡터 $u$와 실수 $\theta$에 대한 $\operatorname{Rot}(u, \theta)$이고, 행렬군의 리 대수의 예의 (4)에 의해 이것은 $\exp(\theta K_u)$이다. 고전적인 행렬군의 리 대수의 (7)의 (iii)에 의해 $\theta K_u \in \mathfrak{so}(3)$이다.

**(3)의 증명.** $A = \exp(X)$이고 $X \in \operatorname{Lie}(G)$이면 $\frac{1}{2}X \in \operatorname{Lie}(G)$이고, $B = \exp(\frac{1}{2}X)$는 $G$의 원소이며 $B^2 = A$이다([[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (2)). $\exp_G$가 전사이면 [[identity-component-and-exponentials|단위행렬의 경로 성분과 지수의 곱]]의 (5)에 의해 $G$는 연결이다. $\operatorname{O}(n)$에서 행렬식은 $1$과 $-1$을 모두 값으로 갖는다($I_n$과 $\operatorname{diag}(-1, 1, \dots, 1)$). $X \in \operatorname{Lie}(\operatorname{O}(n))$이면 $\exp(X)$의 행렬식은 $B^2$의 행렬식이므로 양수이고, 행렬식이 $-1$인 원소는 값이 아니다. $GL_n(\mathbb{R})$에서도 같은 원소가 값이 아니다.

$B \in M_{2 \times 2}(F)$이고 $\det B = 1$이면, $B = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$으로 놓고 계산하여
$$
B^2 = (\operatorname{tr} B)B - I_2
$$
를 얻는다. 예컨대 $(1, 1)$ 성분은 $a^2 + bc = a^2 + ad - 1 = (a + d)a - 1$이다. 이것을 (가)라 하자.

**(4)의 증명.** $X \in \mathfrak{sl}_2(\mathbb{R}) = \operatorname{Lie}(SL_2(\mathbb{R}))$이면(고전적인 행렬군의 리 대수의 (2)), (3)에 의해 $\exp(X) = B^2$인 $B \in SL_2(\mathbb{R})$가 있다. (가)의 대각합을 취하면 $\operatorname{tr} \exp(X) = (\operatorname{tr} B)^2 - 2 \ge -2$이다. 진술의 행렬은 행렬식이 $1$이고 대각합이 $-\frac{5}{2}$이므로 값이 아니다. $SL_2(\mathbb{R})$가 연결인 것은 [[components-of-real-general-linear-group|실일반선형군의 두 경로 성분]]의 (4)이다.

**(5)의 증명.** $B \in SL_2(\mathbb{C})$이고 $B^2 = A$라 하자. (가)에 의해 $(\operatorname{tr} B)B = A + I_2 = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이다. 양쪽의 행렬식을 보면 $(\operatorname{tr} B)^2 = 0$이므로 $\operatorname{tr} B = 0$이고, 왼쪽은 영행렬이다. 오른쪽은 영행렬이 아니므로 모순이다. 따라서 (3)에 의해 $A$는 $\exp_{SL_2(\mathbb{C})}$의 값이 아니다. $\det A = 1$이므로 $A \in SL_2(\mathbb{C})$이고, $SL_2(\mathbb{C})$는 연결이다([[complex-linear-groups-are-path-connected|복소 일반선형군과 복소 특수선형군의 경로연결성]]의 (2)).

$N = \begin{pmatrix} 0 & -1 \\ 0 & 0 \end{pmatrix}$이라 하면 $N^2 = O$이고 $\pi i I_2$와 $N$은 교환하므로, 복소 행렬 지수의 법칙의 (1)과 행렬 지수의 (6), (8)에 의해
$$
\begin{aligned}
&\exp(\pi i I_2 + N) \\
&\quad = \exp(\pi i)(I_2 + N) \\
&\quad = -\begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix} = A
\end{aligned}
$$
이다. $\pi i I_2 + N$의 대각합은 $2\pi i \ne 0$이다.

**(6)의 증명.** 행렬군의 리 대수의 예의 (1)이다.
:::

## 예시와 반례

:::example[−1배 행렬은 지수이다]
$SL_2(\mathbb{R})$에서 $-I_2$의 대각합은 $-2$이고, $-I_2 = \exp\begin{pmatrix} 0 & -\pi \\ \pi & 0 \end{pmatrix}$입니다. 그래서 (4)의 부등식에서 등호가 성립하는 경우가 있습니다.
:::

:::example[대각합이 −2인데 지수가 아닌 실행렬]
(5)의 $A$는 실행렬이고 대각합이 $-2$입니다. $A$는 $SL_2(\mathbb{C})$에 제곱근이 없으므로 $SL_2(\mathbb{R})$에도 제곱근이 없고, $\exp_{SL_2(\mathbb{R})}$의 값이 아닙니다. 대각합이 $-2$ 이상이라는 조건은 필요하지만 충분하지는 않습니다.
:::

:::counterexample[군 밖의 지수로 얻는 원소]
$A \in G$가 어떤 행렬의 지수라는 것과 $\exp_G$의 값이라는 것은 다릅니다. (5)의 $A$는 $M_{2 \times 2}(\mathbb{C})$의 행렬의 지수이지만 $\mathfrak{sl}_2(\mathbb{C})$의 행렬의 지수는 아닙니다. 더 작은 예로 $G = \{I_1, -I_1\} \subseteq GL_1(\mathbb{C})$에서는 $(-1) = \exp((\pi i))$이지만 $\operatorname{Lie}(G) = \{O\}$이므로 $(-1)$은 $\exp_G$의 값이 아닙니다.
:::

:::counterexample[전사이지만 단사가 아닌 경우]
$\exp_{\operatorname{SO}(3)}$은 전사이지만 단사가 아닙니다. 단위벡터 $u$마다 $\exp(2\pi K_u) = I_3 = \exp(O)$입니다. 단위행렬 근처에서만 보면 단사입니다. 닫힌 부분군 정리의 (2)가 말하는 것은 그 근처입니다.
:::

## 확인 질문

:::check[$\exp_G$가 전사인 닫힌 행렬군 $G$에서는 모든 원소가 제곱근을 갖는가?]
그렇습니다. (3)의 첫 문장입니다. 같은 까닭으로 자연수 $m$마다 $B^m = A$인 $B \in G$가 있습니다. $B = \exp(\frac{1}{m}X)$로 잡으면 됩니다.
:::

:::check[행렬식이 양수인 실행렬의 군은 연결인데 $n = 2$일 때 $\exp_G$가 전사인가?]
아닙니다. $A = \begin{pmatrix} -2 & 0 \\ 0 & -\frac{1}{2} \end{pmatrix}$이 $X \in M_{2 \times 2}(\mathbb{R})$의 지수라 합시다. $1 = \det A = \exp(\operatorname{tr} X)$이고 실수의 지수함수는 단사이므로 $\operatorname{tr} X = 0$이고, $X \in \mathfrak{sl}_2(\mathbb{R})$이어서 (4)와 어긋납니다. $n = 1$이면 양수 $x$에 대한 $(x)$는 $(\ln x)$의 지수이므로 전사입니다.
:::
