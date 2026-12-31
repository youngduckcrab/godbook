---
title: 전달함수의 극
title_en: Poles of a Transfer Function
aliases: [전달함수의 극과 고윳값, 영점과 극의 소거, poles of a transfer matrix, pole-zero cancellation]
kind: theorem
field: control-theory
msc: ["93B15", "93B60"]
level: undergrad
summary: 전달함수의 극은 언제나 상태 행렬의 고윳값이다. 제어가능하고 관측가능하면 거꾸로 모든 고윳값이 극이 되고, 입력과 출력이 하나씩이면 분자와 분모에 공통근이 없는 것이 최소 실현이라는 것과 같다.
requires: [minimal-realization, transfer-function, impulse-response-and-markov-parameters, kalman-rank-condition, duality-of-controllability-and-observability, observability-gramian, coprime-polynomials-and-bezout, factorization-of-real-polynomials, eigenvalues-of-complexified-real-matrix, degree-of-a-polynomial, polynomials-and-polynomial-functions]
proof: full
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "1.6절, p.14; 4.7절, p.83; 6.5절 State space models and their transfer functions, Theorem 6.5의 증명과 뒤의 예, pp.113–114; 6.7절 Exercise 6.7.3, p.118; 8.2절 Transfer function approach, p.151; 9.4절 Zeros and sensitivity, p.161"
    checked: original
    note: "출처는 Theorem 6.5의 증명에서 고윳값이 서로 다를 때 제어가능하고 관측가능한 것과 극이 지워지지 않는 것을 견준다. p.151은 최소라는 것이 분자와 분모에 공통근이 없는 것과 같다는 (3)을 증명 없이 적는다. 출처는 p.14에서 분모의 근을, p.161에서 특성다항식의 근을 극이라 하므로 약분되는 근도 극에 들 수 있다. 이 항목은 값을 갖지 않는 점만 극이라 한다. 반례의 전달함수 $(X - 1)/((X + 1)(X - 1))$은 Exercise 6.7.3에 든 것이다. (2)와 (3)은 고윳값이 겹치는 경우까지 다루고, 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$, $p$는 자연수이고 $(A, B, C)$는 차수 $n$의 계, $G = G_{A,B,C}$는 그 [[transfer-function|전달함수]]이다. $p_A = \det(XI_n - A)$이고, 유리함수가 $s \in \mathbb{C}$에서 값을 갖는다는 것은 그 항목의 뜻이다. $A$의 고윳값은 $p_A$의 [[factorization-of-real-polynomials|복소수 근]]을 뜻한다. 실행렬을 복소벡터에 곱할 때는 성분을 복소수로 옮겨 곱한다.

**극.** $\lambda \in \mathbb{C}$라 하자. 유리함수 $g \in \mathbb{R}(X)$가 $\lambda$에서 값을 갖지 않으면 $\lambda$를 $g$의 **극**(pole)이라 한다. $G$의 성분 가운데 적어도 하나가 $\lambda$를 극으로 가지면 $\lambda$를 $G$의 극이라 한다.

다음이 성립한다.

1. (극은 고윳값이다) $G$의 모든 극은 $A$의 고윳값이다.
2. (최소 실현의 경우) $(A, B)$가 제어가능하고 $(A, C)$가 관측가능하면 $G$의 극 전체의 집합은 $A$의 고윳값 전체의 집합과 같다.
3. (입력과 출력이 하나씩일 때) $m = p = 1$이고 $B = b$, $C = c$이며 $G \ne 0$이라 하자. $N = c\operatorname{adj}(XI_n - A)b$로 둔다. $(A, b, c)$가 [[minimal-realization|최소]]인 것은 정확히 $N$과 $p_A$에 공통인 복소수 근이 없을 때이다.
:::

:::english
Let $(A, B, C)$ be a system of order $n$ with $m$ inputs and $p$ outputs, and let $G$ be its transfer function. By the eigenvalues of $A$ we mean the complex roots of $p_A = \det(XI_n - A)$.

A number $\lambda \in \mathbb{C}$ is a **pole** of a rational function $g$ if $g$ has no value at $\lambda$, that is, if $g$ cannot be written as $N/D$ with $D(\lambda) \ne 0$. It is a pole of $G$ if it is a pole of at least one entry.

1. Every pole of $G$ is an eigenvalue of $A$.
2. If $(A, B)$ is controllable and $(A, C)$ is observable, the set of poles of $G$ equals the set of eigenvalues of $A$.
3. Let $m = p = 1$, $B = b$, $C = c$, $G \ne 0$ and $N = c\operatorname{adj}(XI_n - A)b$. Then $(A, b, c)$ is minimal if and only if $N$ and $p_A$ have no common complex root.
:::

## 직관

극은 밖에서 들리는 고유한 울림의 빠르기이고, 고윳값은 안에 실제로 있는 울림의 빠르기입니다. 밖에서 들리는 것은 안에 있어야 하므로 극은 모두 고윳값입니다. 거꾸로는 그렇지 않습니다. 두드려도 울리지 않는 부분이나 울려도 소리가 새어 나오지 않는 부분의 울림은 밖에서 들리지 않습니다.

식에서는 이것이 약분으로 나타납니다. 전달함수를 $N/p_A$로 적었을 때 분자와 분모에 같은 일차인수가 있으면 지워지고, 그 고윳값은 분모에서 덜 보이거나 아예 사라집니다. 제어가능하고 관측가능하면 이런 일이 없다는 것이 (3)입니다. 입력과 출력이 여러 개이면 어느 성분 하나에서만 보여도 극으로 칩니다.

## 증명

:::idea
(2)는 고윳값 $\lambda$가 극이 아니라고 하고 고유벡터 $v$에 대한 $CA^j(sI_n - A)^{-1}v = CA^jv/(s - \lambda)$를 본다. 왼쪽은 $\lambda$ 가까이에서 유계이므로 $CA^jv = 0$이어야 한다.
:::

:::hint
제어가능하면 $v$를 $A^kBw_k$들의 합으로 쓸 수 있습니다. $(XI_n - A)^{-1}A^K$은 충격응답과 마르코프 매개변수의 (2)로 다룹니다.
:::

:::hint
(3)에서 공통근이 있으면 약분해서 차수가 더 작은 실현을 만드십시오.
:::

:::proof
**(1)** $p_A(\lambda) \ne 0$이면 전달함수의 (2)에 의해 $G$의 모든 성분은 $\lambda$에서 값을 가지므로 $\lambda$는 극이 아니다.

**(2)** (1)에 의해 고윳값이 극임을 보이면 된다. $\lambda$가 $A$의 고윳값인데 $G$의 극이 아니라고 하자. $Av = \lambda v$인 $v \in \mathbb{C}^n$, $v \ne 0$이 있다([[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (2)). $(A, B)$가 제어가능하므로 [[kalman-rank-condition|칼만의 계수 조건]]의 (2)에 의해 $\mathcal{K}(A, B)$의 열은 $\mathbb{R}^n$을 생성하고, $v$의 실수부와 허수부에 이것을 쓰면
$$
v = \sum_{k=0}^{n-1}A^kBw_k
$$
인 $w_0, \dots, w_{n-1} \in \mathbb{C}^m$이 있다. $j \ge 0$을 하나 잡자. [[impulse-response-and-markov-parameters|충격응답과 마르코프 매개변수]]의 (2)에 의해 $CA^j(XI_n - A)^{-1}A^kB = C(XI_n - A)^{-1}A^{j+k}B$는 $X^{j+k}G$에서 다항식을 성분으로 갖는 행렬을 뺀 것이다. $G$의 성분이 $\lambda$에서 값을 가지므로 전달함수의 (2)에 의해 이 행렬의 성분도 $\lambda$에서 값을 갖는다. 곧 $\lambda$에서 $0$이 아닌 분모로 쓸 수 있고, 따라서 $\lambda$ 가까이에서 유계이다. $w_k$를 곱해 더하면, 고윳값이 아닌 $s$에 대하여
$$
CA^j(sI_n - A)^{-1}v = \frac{1}{s - \lambda}\,CA^jv
$$
가 $s$가 $\lambda$로 갈 때 유계이다. 등식은 $(sI_n - A)v = (s - \lambda)v$에서 나온다. 고윳값은 유한 개이므로 $\lambda$에 얼마든지 가까운 고윳값이 아닌 $s$가 있다. 따라서 $CA^jv = 0$이다. $j$는 임의이므로 $j = 0$에서 $Cv = 0$이고, $Av = \lambda v$이므로 [[duality-of-controllability-and-observability|제어가능성과 관측가능성의 쌍대성]]의 (3)에 의해 $(A, C)$가 관측가능하다는 가정에 어긋난다.

**(3)** $G = N/p_A$이고 $G \ne 0$이므로 $N \ne 0$이다. **공통근이 있으면 최소가 아니다.** $z$가 공통인 복소수 근이라 하자. $z$가 실수이면 $E = X - z$로, 아니면 $E = (X - \operatorname{Re}z)^2 + (\operatorname{Im}z)^2$으로 두면 $E$는 $N$과 $p_A$를 모두 나눈다([[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 (4)). $N = EN_1$, $p_A = ED_1$이면 $D_1$은 모닉이고 차수가 $n$보다 작으며 $G = N_1/D_1$이다. $N_1 \ne 0$이고 $G$는 진분수식이므로 $\deg D_1 \ge 1$이다. 전달함수의 (3)에 의해 $G$는 차수가 $\deg D_1$인 실현을 가지므로 $(A, b, c)$는 최소가 아니다.

**공통근이 없으면 최소이다.** $(A', b', c')$이 $G$의 차수 $n'$인 실현이고 $G = N'/p_{A'}$이라 하자. $N$과 $p_A$는 서로소이다. 둘을 나누는 모닉 다항식의 차수가 $1$ 이상이면 그 복소수 근이 공통근이 되기 때문이다([[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (4)). $Np_{A'} = N'p_A$이므로 $p_A$는 $Np_{A'}$을 나누고, [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (4)의 (i)에 의해 $p_{A'}$을 나눈다. 따라서 $n \le n'$이다.
:::

## 예시와 반례

:::example[같은 고윳값이 두 번 나오는 최소 실현]
$A = \begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix}$, $b = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$, $c = \begin{pmatrix} 1 & 0 \end{pmatrix}$이면 $G = 1/(X + 1)^2$입니다. $N = 1$은 근이 없으므로 (3)에 의해 최소이고, 극은 $-1$ 하나입니다. 고윳값의 집합도 $\{-1\}$입니다. (2)는 집합만 비교하고 몇 번 겹치는지는 말하지 않습니다.
:::

:::counterexample[극이 고윳값보다 적은 경우]
$A = \operatorname{diag}(-1, 1)$, $b = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$, $c = \begin{pmatrix} 1 & 0 \end{pmatrix}$이면
$$
G = \frac{X - 1}{(X + 1)(X - 1)} = \frac{1}{X + 1}
$$
입니다. 고윳값 $1$은 극이 아닙니다. $(A, b)$는 제어가능하지만 $(A, c)$는 관측가능하지 않습니다. 둘 가운데 하나만으로는 (2)를 얻지 못합니다.
:::

## 확인 질문

:::check[고윳값의 집합과 극의 집합이 같으면 최소 실현인가?]
아닐 수 있습니다. $A = -I_2$, $b = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, $c = \begin{pmatrix} 1 & 0 \end{pmatrix}$이면 고윳값과 극이 모두 $-1$뿐이지만, $G = 1/(X + 1)$은 차수가 $1$인 실현을 가집니다. (3)으로 보면 $N = X + 1$과 $p_A = (X + 1)^2$에 공통근이 있습니다.
:::

:::check[$\lambda$가 $G$의 극이면 $\overline{\lambda}$도 극인가?]
그렇습니다. $\overline{\lambda}$에서 $0$이 아닌 분모 $D$로 쓸 수 있으면, $D$의 계수가 실수이므로 $D(\lambda) = \overline{D(\overline{\lambda})} \ne 0$이 되어 $\lambda$도 극이 아닙니다.
:::
