---
title: 딸림 표현의 미분과 가환성
title_en: The Derivative of the Adjoint Representation and Commutativity
aliases: [Ad 와 ad, 가환 리 대수와 아벨군, 중심의 리 대수, "Ad(exp X) = exp(ad X)", derivative of the adjoint representation, center of a matrix group]
kind: theorem
field: lie-groups
msc: ["22E15", "17B05"]
level: undergrad
summary: 행렬군의 딸림 표현 Ad 의 리 대수 준동형이 리 대수의 딸림 표현 ad 이고 Ad(exp X) 가 ad(X) 의 지수라는 것을 보인다. 그 결과로 리 괄호가 0 인 것과 지수가 교환하는 것이 같고, 연결인 행렬군이 아벨군인 것은 리 대수가 가환일 때이며, 중심의 리 대수가 정해진다.
proof: full
requires: [closed-matrix-group, lie-algebra-of-a-matrix-group, lie-algebra, matrix-exponential, complex-matrix-exponential-laws, continuous-homomorphism-of-matrix-groups, derivative-of-a-continuous-homomorphism, kernel-and-uniqueness-of-homomorphisms, adjoint-representation, identity-component-and-exponentials, connected-space, subgroup-examples, matrix-in-bases, power-of-linear-map, matrix-space-metric, conjugation-by-unit-quaternions, su2-and-so3-lie-algebras, rotation-about-an-axis, quaternion, lie-algebras-of-classical-groups, special-unitary-group, rotation-group, unitary-groups-are-path-connected]
sources:
  - ref: hall-groups-and-representations
    loc: "3장 Lie Algebras and the Exponential Mapping, 6절 Properties of the Lie Algebra, Proposition 3.21 과 증명, p.44; 8절 Lie Algebras, Definition 3.32, Proposition 3.33 과 식 (3.17), p.47–48; 10절 Exercises, 연습문제 13, p.51; 5장 Basic Representation Theory, 10절 Exercises, 연습문제 17, p.99"
    checked: original
    note: "Proposition 3.21 은 Ad 가 주는 리 대수 준동형의 X 에서의 값이 Y 를 [X, Y] 로 보낸다는 것((1)), 식 (3.17)은 (2)의 첫째 식이다. Proposition 3.21 의 증명도 켤레를 t 로 미분하고, (3.17)도 (1)과 준동형의 일반 정리에서 얻는다. Definition 3.32 는 ad 를 리 괄호로 정의하고, Proposition 3.33 은 ad 가 리 대수 준동형이라는 것이다. 연습문제 13 은 (2)의 급수를 거듭제곱의 전개로 직접 확인하라는 것이다. 5장 연습문제 17 은 SU(2) 에서 ad E_i 를 행렬로 쓰면 𝔰𝔬(3) 의 기저 F_i 가 된다는 것으로, 예시 '단위 사원수의 딸림 표현을 미분하기' 와 겹친다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "1.3절 Exponential map and adjoint representation, 식 (1.3.5)–(1.3.7), p.17; Proposition 1.40, p.17–18; Exercise 1.41 의 (iii), p.18; Proposition 1.42, p.18–19; Remark 1.43, p.19; 1.4절 Closed subgroups, Corollary 1.55 와 증명, Remark 1.56, Exercise 1.57 의 (i), p.23"
    checked: original
    note: "출처는 ad 를 Ad 의 미분으로 정의하고((1.3.5)) Ad(exp(X)) = exp(ad(X)) 를 적은 뒤((1.3.7)), Proposition 1.40 에서 캠벨 공식으로 ad(X)Y = [X, Y] 를 얻는다((1)). 이 항목은 ad 를 리 괄호로 정의한 것에서 출발해 켤레를 직접 미분한다. Proposition 1.42 는 연결인 리 군이 아벨군인 것이 리 대수가 가환일 때라는 것으로 (4)의 둘째 문장이고, 그 증명에 (3)의 양쪽 방향의 논법이 들어 있다. Remark 1.43 은 교환하는 두 원소의 합의 지수가 지수의 곱이라는 것이다. Corollary 1.55 는 연결인 리 군의 중심이 리 부분군이고 그 리 대수가 리 대수의 중심이라는 것으로 (5)와 같다. Exercise 1.41 의 (iii)은 행렬군에서 [X, Y] = XY − YX 임을 보이라는 것이다. Remark 1.56 은 Corollary 1.55 에서 (4)의 둘째 문장의 한 방향을 다시 얻는다. Exercise 1.57 의 (i)은 U(3) 의 중심이 절댓값이 1 인 수의 스칼라행렬 전체라는 것으로, 예시 '유니터리 군의 중심' 과 겹친다."
  - ref: etingof-lie-groups
    loc: "7.2절 The commutator, Proposition 7.11 의 (iv), p.44; 8.1절 The Jacobi identity, Proposition 8.3, p.45; 9.2절 The center of G and g, Proposition 9.8 과 증명, Remark 9.9, p.50–51"
    checked: original
    note: "Proposition 7.11 의 (iv)의 끝은 ad 가 Ad 의 1 에서의 미분이라는 것이고((1)), Proposition 8.3 은 exp(ad x) = Ad(exp x) 이다((2)의 첫째 식). 출처는 둘이 같은 미분방정식을 만족한다는 것으로 증명한다. Proposition 9.8 은 연결인 리 군의 중심이 닫힌 부분군이고 그 리 대수가 리 대수의 중심이라는 것으로 (5)와 같다. 출처도 딸림 표현의 핵으로 본다. Remark 9.9 는 연결이 아닐 수도 있는 군의 중심의 리 대수를 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이며, $G$는 $F$ 위의 $n \times n$ [[closed-matrix-group|닫힌 행렬군]]이다. $\operatorname{Lie}(G)$는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]]이고 $\mathbb{R}$ 위의 리 대수로 본다. 리 괄호 $[X, Y] = XY - YX$와 가환 리 대수, 리 대수의 딸림 표현 $\operatorname{ad}$는 [[lie-algebra|리 대수]]의 것, 곧 $\operatorname{ad}(X)Y = [X, Y]$이다. $\operatorname{Ad}$와 $\operatorname{Ad}_{\mathcal{B}}$는 [[adjoint-representation|행렬군의 딸림 표현]], $\operatorname{Lie}(\varphi)$는 [[derivative-of-a-continuous-homomorphism|연속 준동형이 주는 리 대수 준동형]], $\exp$는 [[matrix-exponential|행렬 지수]], 선형사상의 거듭제곱 $\operatorname{ad}(X)^k$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]], 중심 $Z(G)$는 [[subgroup-examples|부분군의 예와 교집합]]의 (5)의 것이다. $G_0$은 $G$에서 $I_n$을 포함하는 경로 성분이다([[identity-component-and-exponentials|단위행렬의 경로 성분과 지수의 곱]]). $X, Y \in \operatorname{Lie}(G)$라 하자.

1. (미분) $\dim \operatorname{Lie}(G) \ge 1$이고 $\mathcal{B}$가 $\operatorname{Lie}(G)$의 기저이면
   $$
   \operatorname{Lie}(\operatorname{Ad}_{\mathcal{B}})X = [\operatorname{ad}(X)]_{\mathcal{B}}
   $$
   이다.
2. (지수) (1)의 가정에서
   $$
   \operatorname{Ad}_{\mathcal{B}}(\exp(X)) = \exp\bigl([\operatorname{ad}(X)]_{\mathcal{B}}\bigr)
   $$
   이다. 또 ($\dim \operatorname{Lie}(G) = 0$이어도) $0$ 이상인 정수 $N$에서의 값이
   $$
   \sum_{k=0}^{N} \frac{1}{k!}\operatorname{ad}(X)^k Y
   $$
   인 행렬열은 $\exp(X)\,Y\exp(-X)$로 수렴한다.
3. (괄호가 0 인 두 원소) $[X, Y] = O$인 것은 정확히 모든 실수 $s$, $t$에서
   $$
   \begin{aligned}
   &\exp(sX)\exp(tY) \\
   &\quad = \exp(tY)\exp(sX)
   \end{aligned}
   $$
   일 때이다.
4. (아벨군) $\operatorname{Lie}(G)$가 가환인 것은 정확히 $G_0$이 아벨군일 때이다. 따라서 $G$가 [[connected-space|연결]]이면, $G$가 아벨군인 것은 정확히 $\operatorname{Lie}(G)$가 가환일 때이다.
5. (중심) $G$가 연결이면 $Z(G)$는 $F$ 위의 닫힌 행렬군이고
   $$
   \begin{aligned}
   &\operatorname{Lie}(Z(G)) = \{X \in \operatorname{Lie}(G) : \\
   &\qquad \text{모든 } Y \in \operatorname{Lie}(G)\text{에서} \\
   &\qquad [X, Y] = O\}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$, let $n$ be a natural number and let $G$ be an $n \times n$ closed matrix group over $F$. Regard $\operatorname{Lie}(G)$ as a Lie algebra over $\mathbb{R}$, with $\operatorname{ad}(X)Y = [X, Y] = XY - YX$. Let $\operatorname{Ad}$ be the adjoint representation of $G$, with $\operatorname{Ad}_{\mathcal{B}}$ its matrix form for a basis $\mathcal{B}$, let $Z(G)$ be the center of $G$ and let $G_0$ be the path component of $G$ containing $I_n$. Let $X, Y \in \operatorname{Lie}(G)$.

1. (Derivative) If $\dim \operatorname{Lie}(G) \ge 1$ and $\mathcal{B}$ is a basis of $\operatorname{Lie}(G)$, then
   $$
   \operatorname{Lie}(\operatorname{Ad}_{\mathcal{B}})X = [\operatorname{ad}(X)]_{\mathcal{B}}.
   $$
2. (Exponential) Under the assumptions of (1),
   $$
   \operatorname{Ad}_{\mathcal{B}}(\exp(X)) = \exp\bigl([\operatorname{ad}(X)]_{\mathcal{B}}\bigr).
   $$
   Moreover (even if $\dim \operatorname{Lie}(G) = 0$) the sequence of matrices whose value at the integer $N \ge 0$ is
   $$
   \sum_{k=0}^{N} \frac{1}{k!}\operatorname{ad}(X)^k Y
   $$
   converges to $\exp(X)\,Y\exp(-X)$.
3. (Two elements with zero bracket) $[X, Y] = O$ if and only if, for all real $s$ and $t$,
   $$
   \begin{aligned}
   &\exp(sX)\exp(tY) \\
   &\quad = \exp(tY)\exp(sX).
   \end{aligned}
   $$
4. (Abelian groups) $\operatorname{Lie}(G)$ is abelian if and only if $G_0$ is abelian. Hence, if $G$ is connected, then $G$ is abelian if and only if $\operatorname{Lie}(G)$ is abelian.
5. (Center) If $G$ is connected, then $Z(G)$ is a closed matrix group over $F$ and
   $$
   \begin{aligned}
   &\operatorname{Lie}(Z(G)) = \{X \in \operatorname{Lie}(G) : \\
   &\qquad [X, Y] = O \\
   &\qquad \text{for every } Y \in \operatorname{Lie}(G)\}.
   \end{aligned}
   $$
:::

## 직관

도는 원판 위에 선풍기를 고정해 놓았다고 합시다. 원판이 도는 만큼 바람의 방향도 따라 돕니다. $Y$가 처음의 바람이면 $\exp(tX)Y\exp(-tX)$가 시각 $t$의 바람이고, 막 돌기 시작한 순간에 방향이 바뀌는 빠르기가 $[X, Y]$입니다. (1)은 이 말을 행렬로 적은 것입니다. $\operatorname{Ad}$는 다 돌린 결과를, $\operatorname{ad}$는 돌리기 시작하는 속도를 말합니다.

(2)는 거꾸로 속도에서 결과를 되찾습니다. 한참 돈 뒤의 바람은 $Y$, $[X, Y]$, $\frac{1}{2}[X, [X, Y]]$, …를 차례로 더한 것의 극한입니다. $[X, Y] = O$이면 첫 항 뒤가 모두 사라져 바람은 전혀 바뀌지 않습니다. 그래서 (3)이 성립합니다.

(4)와 (5)는 이것을 군 전체로 넓힌 것입니다. 무한히 많은 원소의 순서를 바꿔 보는 대신 유한차원 공간의 괄호만 계산하면 됩니다. 다만 지수의 곱으로 닿지 않는 원소는 괄호에 보이지 않으므로 연결이라는 가정이 따라다닙니다.

## 증명

:::idea
$\exp(tX)Y\exp(-tX)$를 $0$에서 미분하면 $[X, Y]$이다. 이 하나로 (1)이 나오고, (1)을 연속 준동형의 일반 정리에 넣으면 (2)와 (5)가 나온다. (3)과 (4)는 같은 계산과 지수의 곱으로 얻는다.
:::

:::hint
$\operatorname{Ad}_{\mathcal{B}}(\exp(tX))$의 $k$번째 열은 어떤 행렬의 좌표벡터인가? 좌표를 취하는 함수는 선형이므로 미분과 바꿀 수 있다.
:::

:::hint
(3)의 뒤쪽 조건에서 $s$를 고정하면 $\exp(sX)Y\exp(-sX)$와 $Y$의 지수가 모든 $t$에서 같다. 이제 $s$로 미분한다.
:::

:::proof
"법칙의 ($n$)"은 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 번호이다. $\Gamma(t) = \exp(tX)\,Y\exp(-tX)$로 두면 $\Gamma(t) = \operatorname{Ad}(\exp(tX))Y \in \operatorname{Lie}(G)$이고, 법칙의 (5)의 (ii)와 (6)에 의해 $\Gamma$는 $0$에서 미분가능하고 $\Gamma'(0) = XY - YX = [X, Y]$이다.

**(1)의 증명.** $\mathcal{B} = Y_1, \dots, Y_d$라 하고 $k \in \{1, \dots, d\}$라 하자. $\operatorname{Ad}_{\mathcal{B}}$는 연속 준동형이므로(행렬군의 딸림 표현의 (3)) $\operatorname{Lie}(\operatorname{Ad}_{\mathcal{B}})X$는 $t$에서의 값이 $\operatorname{Ad}_{\mathcal{B}}(\exp(tX))$인 함수의 $0$에서의 미분계수이다(연속 준동형이 주는 리 대수 준동형의 (1)). 그 $k$번째 열은 $\exp(tX)Y_k\exp(-tX)$의 $\mathcal{B}$에 관한 좌표벡터이다. $Z \in \operatorname{Lie}(G)$에서의 값이 $j$번째 좌표를 성분으로 하는 $1 \times 1$ 행렬인 함수는 $\mathbb{R}$-선형이므로, 연속 준동형이 주는 리 대수 준동형의 (6)의 (ii)에 의해 $(j, k)$ 성분의 $0$에서의 미분계수는 $[X, Y_k]$의 $j$번째 좌표이다. 이것은 $[\operatorname{ad}(X)]_{\mathcal{B}}$의 $(j, k)$ 성분이다([[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (2)). 행렬값 함수의 미분계수는 성분마다 정해지므로(법칙의 (5)) 식을 얻는다.

**(2)의 증명.** 첫째 식은 연속 준동형이 주는 리 대수 준동형의 (1)에서 $t = 1$로 둔 것과 (1)이다. $\dim \operatorname{Lie}(G) = 0$이면 $X = Y = O$이고 둘째 문장의 행렬열은 모든 항이 $O$이다. $d = \dim \operatorname{Lie}(G) \ge 1$이라 하고 $M = [\operatorname{ad}(X)]_{\mathcal{B}}$, $T_N = \sum_{k=0}^{N} \frac{1}{k!}\operatorname{ad}(X)^k$로 두자. 선형사상과 행렬의 거듭제곱의 (6)에 의해 $[\operatorname{ad}(X)^k]_{\mathcal{B}} = M^k$이므로 $[T_N]_{\mathcal{B}} = \sum_{k=0}^{N} \frac{1}{k!}M^k$이다. 행렬 지수의 정의에 의해 이것의 각 성분은 $\exp(M) = \operatorname{Ad}_{\mathcal{B}}(\exp(X))$의 성분으로 수렴한다. 따라서 $T_NY$의 좌표벡터 $[T_N]_{\mathcal{B}}[Y]_{\mathcal{B}}$의 각 성분은 $\operatorname{Ad}_{\mathcal{B}}(\exp(X))[Y]_{\mathcal{B}}$, 곧 $\operatorname{Ad}(\exp(X))Y$의 좌표벡터의 성분으로 수렴한다. 좌표가 $x_1, \dots, x_d$인 원소는 $x_1Y_1 + \cdots + x_dY_d$이므로 $(T_NY)$의 각 성분은 $\operatorname{Ad}(\exp(X))Y = \exp(X)Y\exp(-X)$의 성분으로 수렴하고, [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (iv)에 의해 행렬열로 수렴한다.

**(3)의 증명.** $[X, Y] = O$이면 $(sX)(tY) = (tY)(sX)$이다. 행렬 지수의 (7)을 쓰면 $\exp(sX)$는 $tY$와 교환하고, 다시 쓰면 $\exp(tY)$와 교환한다. 거꾸로 모든 실수 $s$, $t$에서 등식이 성립한다고 하자. 행렬 지수의 (7)에 의해
$$
\begin{aligned}
&\exp\bigl(t\,\Gamma(s)\bigr) \\
&\quad = \exp(sX)\exp(tY)\exp(-sX) \\
&\quad = \exp(tY)
\end{aligned}
$$
가 모든 $t$에서 성립하므로 법칙의 (7)에 의해 $\Gamma(s) = Y$이다. 모든 $s$에서 그러하므로 $\Gamma$는 상수이고 $[X, Y] = \Gamma'(0) = O$이다.

**(4)의 증명.** $\operatorname{Lie}(G)$가 가환이라 하자. (3)에 의해 $X, Y \in \operatorname{Lie}(G)$이면 $\exp(X)$와 $\exp(Y)$는 교환한다. $G_0$의 원소는 이런 지수의 유한 곱이므로(단위행렬의 경로 성분과 지수의 곱의 (1)) $G_0$은 아벨군이다. 거꾸로 $G_0$이 아벨군이면, $X, Y \in \operatorname{Lie}(G)$이고 $s$, $t$가 실수일 때 $\exp(sX), \exp(tY) \in G_0$이므로 둘은 교환하고, (3)에 의해 $[X, Y] = O$이다. $G$가 연결이면 $G = G_0$이다(같은 항목의 (1), (5)).

**(5)의 증명.** $\dim \operatorname{Lie}(G) = 0$이면 연결인 $G$의 원소는 모두 $\exp(O) = I_n$의 곱이므로 $G = \{I_n\}$이고, 양쪽이 $\{O\}$이다. $\dim \operatorname{Lie}(G) \ge 1$이라 하고 기저 $\mathcal{B}$를 하나 잡자. $\operatorname{Ad}_{\mathcal{B}}(A)$가 단위행렬인 것은 정확히 $\operatorname{Ad}(A)$가 항등함수일 때이므로, 행렬군의 딸림 표현의 (4)에 의해 $Z(G) = \operatorname{Ker} \operatorname{Ad}_{\mathcal{B}}$이다. 연속 준동형의 핵은 닫힌 행렬군이고([[continuous-homomorphism-of-matrix-groups|행렬군의 연속 준동형]]의 (2)), [[kernel-and-uniqueness-of-homomorphisms|준동형의 핵, 유일성, 전사]]의 (1)과 (1)에 의해 $\operatorname{Lie}(Z(G))$는 $[\operatorname{ad}(X)]_{\mathcal{B}} = O$인 $X$ 전체이다. 이것은 $\operatorname{ad}(X)$가 영사상이라는 것, 곧 모든 $Y$에서 $[X, Y] = O$라는 것과 같다.
:::

## 예시와 반례

:::example[단위 사원수의 딸림 표현을 미분하기]
$G = \operatorname{SU}(2)$이고 $\mathcal{B}$가 $\mathbf{i}, \mathbf{j}, \mathbf{k}$이면 $\operatorname{Ad}_{\mathcal{B}} = \Phi_{\mathrm{rot}}$입니다. $[\widehat{v}, \widehat{w}] = 2(v \times w)^{\wedge}$이므로 $[\operatorname{ad}(\widehat{v})]_{\mathcal{B}} = 2K_v$이고, (1)은 $\operatorname{Lie}(\Phi_{\mathrm{rot}})(\widehat{v}) = 2K_v$를 다시 줍니다. $\Phi_{\mathrm{rot}}$의 값을 하나도 계산하지 않고 얻은 식입니다.
:::

:::example[두 항에서 끝나는 급수]
$X = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $Y = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이면 $[X, Y] = -2X$이고 $[X, [X, Y]] = O$입니다. 따라서 (2)에 의해 $\exp(X)Y\exp(-X) = Y - 2X = \begin{pmatrix} 1 & -2 \\ 0 & -1 \end{pmatrix}$입니다. $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}Y\begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}$을 직접 곱해도 같습니다.
:::

:::example[유니터리 군의 중심]
$\operatorname{U}(n)$은 연결입니다. $\operatorname{U}(n)$의 중심에 드는 행렬의 리 대수는 (5)에 의해 $\mathfrak{u}(n)$의 모든 원소와 교환하는 $X \in \mathfrak{u}(n)$ 전체입니다. 복소 $n \times n$ 행렬은 모두 $Y + iZ$($Y, Z \in \mathfrak{u}(n)$) 꼴이므로 이런 $X$는 모든 복소 행렬과 교환하고, 따라서 $X = iyI_n$($y$는 실수)입니다.
:::

:::counterexample[아벨군이 아니지만 리 대수가 가환인 군]
$\operatorname{O}(2)$의 리 대수 $\mathfrak{so}(2)$는 $1$차원이므로 가환이지만 $\operatorname{O}(2)$는 아벨군이 아닙니다. $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$과 $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$은 교환하지 않습니다. (4)의 앞 문장대로 가환인 것은 단위행렬의 성분 $\operatorname{SO}(2)$입니다.
:::

:::counterexample[지수가 교환하지만 괄호가 0 이 아닌 두 원소]
$X = \begin{pmatrix} 0 & -2\pi \\ 2\pi & 0 \end{pmatrix}$, $Y = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이면 $\exp(X) = I_2$이므로 $\exp(X)$와 $\exp(Y)$는 교환합니다. 그러나 $[X, Y] = \begin{pmatrix} -2\pi & 0 \\ 0 & 2\pi \end{pmatrix} \ne O$입니다. (3)에서 "모든 실수 $s$, $t$에서"를 $s = t = 1$로 줄일 수 없습니다.
:::

## 확인 질문

:::check[연결인 닫힌 행렬군 $G$에서 $\dim G = 1$이면 $G$는 아벨군인가?]
그렇습니다. $\operatorname{Lie}(G)$는 원소 하나 $X$로 생성되고 $[aX, bX] = ab[X, X] = O$이므로 가환입니다. (4)를 씁니다. 연결이 아니면 $\operatorname{O}(2)$처럼 그렇지 않을 수 있습니다.
:::

:::check[$\operatorname{SO}(3)$의 중심이 이산이라는 것을 리 대수로 어떻게 보는가?]
$\operatorname{SO}(3)$은 연결이므로 (5)를 쓸 수 있습니다. $K_v$가 모든 $K_w$와 괄호가 $O$이면 모든 $w$에서 $v \times w = 0$이고, $v \ne 0$이면 $v$와 나란하지 않은 $w$에서 어긋나므로 $v = 0$입니다. 따라서 중심의 리 대수는 $\{O\}$이고 중심은 이산입니다. 실제로 중심은 $\{I_3\}$이지만, 이산인 원소가 몇 개인지는 리 대수만으로 알 수 없습니다.
:::
