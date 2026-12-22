---
title: 좌표의 부호와 자리를 바꾸는 사상의 사상도
title_en: Degrees of Reflections and of the Antipodal Map
aliases: [대척 사상, 대척 사상의 사상도, 반사의 사상도, 부호 치환 행렬의 사상도, antipodal map, degree of a reflection]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55M25"]
level: undergrad
summary: 좌표의 자리를 섞고 부호를 바꾸는 행렬이 주는 구면의 사상의 사상도는 그 행렬의 행렬식과 같다. 좌표 하나의 부호를 바꾸는 사상의 사상도는 -1이고, 모든 점을 반대쪽 점으로 보내는 대척 사상의 사상도는 (-1)ⁿ⁺¹ 이다. 따라서 대척 사상이 항등함수와 호모토픽한 것은 정확히 n 이 홀수일 때이다.
requires: [degree-of-a-sphere-map, cross-polytope-complex, unit-sphere-in-rn, homotopy-of-maps, homotopy-is-an-equivalence-relation, matrix, matrix-vector-product, determinant, symmetric-group, sign-of-a-permutation, power-of-a-real-number, standard-basis, standard-inner-product, inner-product-space, continuity-of-maps-into-rn, subspace-and-continuity, induced-homomorphism-of-a-continuous-map, plane-and-complex-plane]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절 Application: Maps of Spheres and Fixed Point Theorems, and Euler Number, Definition 4.1.32, Theorem 4.1.32 와 그 뒤 문단, p.69"
    checked: original
    note: "대척 사상의 정의와 (3)의 근거이다. 출처는 n ≥ 1 이면 대척 사상 a(x) = −x 의 사상도가 (−1)^{n+1} 이라고 진술하고, 좌표 하나에 −1 을 곱하는 사상의 사상도가 −1 이므로 좌표마다의 그런 사상 n + 1 개를 합성한다는 것을 'The idea of the proof' 로 적는다. 단체 근사를 따지는 완전한 증명은 다른 책([111])을 보라고 한다. 이 항목은 대척 사상이 십자다면체 모양 복합체의 단체 사상의 실현이라는 것으로 증명한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절, Theorem 4.1.35 의 증명, p.69"
    checked: original
    note: "(5)의 식 v 의 근거이다. 출처는 n = 2k − 1 일 때 v(x) = (−x_2, x_1, −x_4, x_3, …, −x_{2k}, x_{2k−1}) 이 x 에 수직이라는 것을 접벡터장의 예로 쓴다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.3.4 소절 Projective Spaces, Theorem 4.3.10 의 증명, p.81"
    checked: original
    note: "(3)을 쓰는 곳이다. 출처는 대척 사상 S^{n−1} → S^{n−1} 의 사상도가 (−1)^n 이라는 것으로 구면 S^n 의 사슬 γ_n 의 경계가 0 임을 보이고, 몫사상이 유도하는 준동형을 셈한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 1$은 정수이다. $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것, 사상도는 [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 것이고, 호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다. $e_1, \dots, e_{n+1}$은 [[standard-basis|ℝⁿ의 표준기저]]를 $\mathbb{R}^{n+1}$에서 쓴 것이고, $Ax$는 [[matrix-vector-product|행렬과 벡터의 곱]], $\det$는 [[determinant|행렬식]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|ℝⁿ 의 표준내적]]이다. $S_{n+1}$은 $\{1, \dots, n + 1\}$의 [[symmetric-group|대칭군]], $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]이다.

**대척 사상.** $x \in \mathbb{S}^n$에서의 값이 $-x$인 함수 $\mathbb{S}^n \to \mathbb{S}^n$을 $\mathbb{S}^n$의 **대척 사상**(antipodal map)이라 한다.

1. (부호 치환 행렬) $\tau \in S_{n+1}$이고 $\delta_1, \dots, \delta_{n+1}$이 $1$이나 $-1$인 수의 열이라 하자. $A$가 모든 $i$에서 $i$번째 열이 $\delta_i e_{\tau(i)}$인 $(n + 1) \times (n + 1)$ [[matrix|행렬]]이면, $x$를 $Ax$로 보내는 함수 $\mathbb{S}^n \to \mathbb{S}^n$이 정해지고 연속이며, 그 사상도는
   $$
   \operatorname{sgn}(\tau)\,\delta_1 \delta_2 \cdots \delta_{n+1} = \det A
   $$
   이다.
2. (좌표 하나와 둘) 한 좌표의 부호만 바꾸는 함수 $\mathbb{S}^n \to \mathbb{S}^n$의 사상도는 $-1$이다. 서로 다른 두 좌표를 맞바꾸는 함수 $\mathbb{S}^n \to \mathbb{S}^n$의 사상도도 $-1$이다.
3. (대척 사상) $\mathbb{S}^n$의 대척 사상의 사상도는 $(-1)^{n+1}$이다. 곧 $n$이 홀수이면 $1$, 짝수이면 $-1$이다.
4. (항등함수와의 비교) $\mathbb{S}^n$의 대척 사상이 항등함수와 호모토픽한 것은 정확히 $n$이 홀수일 때이다.
5. (두 좌표씩 돌리기) $n = 2k - 1$이 홀수라 하자. $x \in \mathbb{S}^n$과 $1 \le j \le k$인 모든 정수 $j$에서
   $$
   \begin{aligned}
   v(x)_{2j-1} &= -x_{2j}, \\
   v(x)_{2j} &= x_{2j-1}
   \end{aligned}
   $$
   로 정한 $v : \mathbb{S}^n \to \mathbb{S}^n$은 연속이고, 모든 $x \in \mathbb{S}^n$에서 $\langle v(x), x \rangle = 0$이다. $v$는 항등함수와도, 대척 사상과도 호모토픽하다.
:::

:::english
Let $n \ge 1$. The **antipodal map** of $\mathbb{S}^n$ is the function $\mathbb{S}^n \to \mathbb{S}^n$ whose value at $x$ is $-x$.

1. (Signed permutation matrices) Let $\tau \in S_{n+1}$ and let $\delta_1, \dots, \delta_{n+1}$ each be $1$ or $-1$. If $A$ is the $(n + 1) \times (n + 1)$ matrix whose $i$th column is $\delta_i e_{\tau(i)}$ for every $i$, then $x \mapsto Ax$ is a well-defined continuous map $\mathbb{S}^n \to \mathbb{S}^n$ of degree $\operatorname{sgn}(\tau)\,\delta_1 \delta_2 \cdots \delta_{n+1} = \det A$.
2. (One or two coordinates) The map $\mathbb{S}^n \to \mathbb{S}^n$ changing the sign of one coordinate has degree $-1$. The map interchanging two distinct coordinates also has degree $-1$.
3. (Antipodal map) The antipodal map of $\mathbb{S}^n$ has degree $(-1)^{n+1}$, that is, $1$ if $n$ is odd and $-1$ if $n$ is even.
4. (Comparison with the identity) The antipodal map of $\mathbb{S}^n$ is homotopic to the identity map exactly when $n$ is odd.
5. (Rotating coordinates in pairs) Let $n = 2k - 1$ be odd. The map $v : \mathbb{S}^n \to \mathbb{S}^n$ given by $v(x)_{2j-1} = -x_{2j}$ and $v(x)_{2j} = x_{2j-1}$ for $1 \le j \le k$ is continuous, and $\langle v(x), x \rangle = 0$ for all $x \in \mathbb{S}^n$. It is homotopic both to the identity map and to the antipodal map.
:::

## 직관

십자다면체 모양 복합체는 좌표축마다 양쪽에 꼭짓점을 하나씩 둔 것이라, 좌표의 자리를 섞고 부호를 바꾸는 사상은 꼭짓점을 꼭짓점으로 보냅니다. 그래서 근사할 필요 없이 단체 사상 하나로 사상도를 셀 수 있고, 그 부호 세기가 행렬식의 부호 세기와 같습니다.

대척 사상은 좌표 $n + 1$개의 부호를 모두 바꿉니다. 하나를 바꿀 때마다 $-1$이 곱해지므로 좌표의 개수가 짝수인지 홀수인지가 답을 정합니다. 좌표가 짝수 개이면 둘씩 짝지어 각 평면에서 반 바퀴 돌려 $x$를 $-x$로 데려갈 수 있고, (5)의 $v$는 그 가운데에서 직각만큼 돌린 자리입니다. 좌표가 홀수 개이면 짝이 맞지 않는데, 다른 방법도 없다는 것을 사상도가 말해 줍니다.

## 증명

:::idea
(1)은 십자다면체 모양 복합체의 (6)이 이미 셈한 것을 사상도로 읽는다. (2)와 (3)은 그 특수한 경우이다. (4)에서 $n$이 짝수이면 사상도가 다르고, 홀수이면 (5)의 $v$를 거쳐 가는 호모토피 두 개를 잇는다.
:::

:::hint
$v(x)$가 $x$와도 $-x$와도 다르다는 것을 내적으로 확인하고, 단위구면의 (3)을 두 번 쓴다.
:::

:::proof
$K = \operatorname{Oct}_n$이고 $\eta_n$은 [[cross-polytope-complex|십자다면체 모양 복합체]]의 위상동형사상이다.

**(1)** $\delta = (\delta_1, \dots, \delta_{n+1})$이라 하고, $i \in \{1, \dots, n + 1\}$에서 $f(i) = \delta_i \tau(i)$, $f(-i) = -\delta_i \tau(i)$인 단체 동형사상 $f : K \to K$를 잡는다(십자다면체 모양 복합체의 (6)의 (i)). 그 (ii)에 의해 모든 $u \in \mathbb{R}^{n+1}$에서 $\lVert Au \rVert = \lVert u \rVert$이므로 $x \in \mathbb{S}^n$이면 $Ax \in \mathbb{S}^n$이다. $x$를 $Ax$로 보내는 함수를 $\varphi : \mathbb{S}^n \to \mathbb{S}^n$이라 하자. 행렬과 벡터의 곱의 (2)와 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (iii), [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)와 (3)의 (i)에 의해 $\varphi$는 연속이다. 같은 (ii)에 의해 모든 $x \in X_K$에서 $\eta_n(X_f(x)) = \varphi(\eta_n(x))$이므로 $\eta_n^{-1} \circ \varphi \circ \eta_n = X_f$이다. [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 (3)의 (i)에 의해 이 함수가 유도하는 준동형은 $H_n(f_\#)$이고, 십자다면체 모양 복합체의 (6)의 (i)에 의해 $H_n(K; \mathbb{Z}) = \tilde{H}_n(K; \mathbb{Z})$의 모든 원소에 $\operatorname{sgn}(\tau)\,\delta_1 \cdots \delta_{n+1}$을 곱한다($n \ge 1$이다). 따라서 이 수가 $\varphi$의 사상도이고, 그 (iii)에 의해 $\det A$와 같다.

**(2)** $k$번째 좌표의 부호만 바꾸는 함수는 $\tau$가 항등치환이고 $\delta_k = -1$, $i \ne k$이면 $\delta_i = 1$인 $A$가 주는 함수이다. 실제로 $Ax = x_1 \delta_1 e_1 + \cdots + x_{n+1} \delta_{n+1} e_{n+1}$이다. (1)에 의해 사상도는 $-1$이다. 서로 다른 $a$번째와 $b$번째 좌표를 맞바꾸는 함수는 $\tau$가 $a$와 $b$를 맞바꾸는 치환이고 $\delta_i$가 모두 $1$인 $A$가 주는 함수이다. 이 $\tau$의 부호는 $-1$이므로([[sign-of-a-permutation|치환의 부호]]) 사상도는 $-1$이다.

**(3)** 대척 사상은 $\tau$가 항등치환이고 $\delta_i$가 모두 $-1$인 $A$가 주는 함수이다. (1)에 의해 사상도는 $-1$을 $n + 1$번 곱한 $(-1)^{n+1}$이고, [[power-of-a-real-number|실수의 거듭제곱]]의 (5)에 의해 뒤의 말이 따른다.

**(5)** $n = 2k - 1$이면 $n + 1 = 2k$이므로 $v(x)$의 좌표가 모두 정해진다. $1 \le j \le k$에서 $\tau(2j - 1) = 2j$, $\tau(2j) = 2j - 1$, $\delta_{2j-1} = 1$, $\delta_{2j} = -1$로 두면 (1)의 $A$에 대하여 $Ax$는 $x_{2j-1}e_{2j} - x_{2j}e_{2j-1}$을 모든 $j$에 걸쳐 더한 것이므로 $v(x) = Ax$이다. (1)에 의해 $v$는 $\mathbb{S}^n$에서 $\mathbb{S}^n$으로의 연속함수이다. 또
$$
\begin{aligned}
&\langle v(x), x \rangle \\
&\quad = \sum_{j=1}^{k} (-x_{2j}x_{2j-1} \\
&\qquad\qquad + x_{2j-1}x_{2j}) = 0
\end{aligned}
$$
이다. $x \in \mathbb{S}^n$에서 $v(x) = x$이면 이 내적은 $1$, $v(x) = -x$이면 $-1$이어야 하므로([[inner-product-space|내적과 내적공간]]의 (2)) $v(x) \ne x$이고 $v(x) \ne -x$이다.

[[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (3)은 두 연속함수 $f$, $g$가 모든 $x$에서 $g(x) \ne -f(x)$이면 $f$가 $g$와 호모토픽하다고 말한다. $f$를 항등함수, $g = v$로 두면 $v(x) \ne -x$이므로 항등함수는 $v$와 호모토픽하다. $f = v$, $g$를 대척 사상으로 두면 $-x \ne -v(x)$이므로 $v$는 대척 사상과 호모토픽하다. 호모토픽이라는 관계는 대칭적이므로([[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (3)) (5)를 얻는다.

**(4)** $n$이 홀수이면 $n = 2k - 1$인 자연수 $k$가 있고, (5)와 호모토피는 동치관계이다의 (3)에 의해 대척 사상은 항등함수와 호모토픽하다. $n$이 짝수이면 (3)에 의해 대척 사상의 사상도는 $-1$이고 항등함수의 사상도는 $1$이므로([[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 (3)), 같은 항목의 (2)에 의해 둘은 호모토픽하지 않다.
:::

## 예시와 반례

:::example[$n = 1$과 $n = 2$에서 본 부호 치환]
$n = 1$이면 (5)의 $v$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 직각 회전 $Jx = (-x_2, x_1)$을 $\mathbb{S}^1$로 제한한 것입니다. 사상도는 $1$이고, 두 번 합성하면 대척 사상 $-x$가 되어 그 사상도도 $1 \cdot 1 = 1$입니다.

$n = 2$에서 세 좌표를 차례로 돌리는 함수 $(x_1, x_2, x_3)$에서 $(x_3, x_1, x_2)$로를 봅시다. $\tau(1) = 2$, $\tau(2) = 3$, $\tau(3) = 1$이고 $\delta_i$가 모두 $1$인 경우이므로 사상도는 $\operatorname{sgn}(\tau) = 1$입니다. 여기에 대척 사상을 합성한 $(-x_3, -x_1, -x_2)$의 사상도는 $1 \cdot (-1)^3 = -1$입니다.
:::

:::counterexample[사상도가 1이고 대척점으로 가는 점이 있는 함수]
$\mathbb{S}^2$에서 $f(x) = (-x_1, -x_2, x_3)$이라 합시다. (1)에 의해 사상도는 $(-1)(-1) \cdot 1 = 1$입니다. 그러나 $x = e_1$에서 $f(x) = -x$이므로, 단위구면의 (3)을 항등함수와 $f$에 바로 쓸 수는 없습니다. 그래도 $f$는 항등함수와 호모토픽합니다. $g(x) = (-x_2, x_1, x_3)$이라 하면 $g(x) = -x$인 $x \in \mathbb{S}^2$는 없습니다. $-x_2 = -x_1$이고 $x_1 = -x_2$이면 $x_1 = x_2 = 0$이고, $x_3 = -x_3$에서 $x_3 = 0$이 되기 때문입니다. 따라서 항등함수는 $g$와 호모토픽하고, $f = g \circ g$이므로 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (6)에 의해 $f$는 항등함수와 호모토픽합니다.
:::

## 확인 질문

:::check[$n$이 짝수일 때 $\mathbb{S}^n$의 대척 사상은 한 좌표의 부호만 바꾸는 사상과 호모토픽합니까?]
호모토픽합니다. 한 좌표의 부호만 바꾸는 사상을 $r$이라 하고, 첫째 좌표를 골랐다고 합시다. $n$이 짝수이면 나머지 좌표는 $n$개로 짝수 개입니다. $u(x)$를 첫째 좌표가 $-x_1$이고 나머지 좌표를 둘씩 짝지어 (5)처럼 돌린 것으로 두면, $u(x) = -r(x)$인 $x$도 $u(x) = x$인 $x$도 $\mathbb{S}^n$에 없습니다. 첫째 좌표에서 $x_1 = 0$이 나오고, 짝지은 좌표에서도 모두 $0$이 나오기 때문입니다. 단위구면의 (3)에 의해 $r$은 $u$와, $u$는 대척 사상과 호모토픽합니다. 다른 좌표를 골라도 같습니다. 두 사상의 사상도는 (2)와 (3)에 의해 모두 $-1$입니다.
:::

:::check[$\mathbb{S}^3$의 대척 사상의 사상도와, $\mathbb{S}^3$의 세 좌표의 부호를 바꾸고 하나를 그대로 두는 사상의 사상도는 각각 얼마입니까?]
차례로 $(-1)^4 = 1$과 $(-1)^3 = -1$입니다. 앞의 것은 (4)에 의해 항등함수와 호모토픽하고, 뒤의 것은 사상도가 $1$이 아니므로 항등함수와 호모토픽하지 않습니다.
:::
