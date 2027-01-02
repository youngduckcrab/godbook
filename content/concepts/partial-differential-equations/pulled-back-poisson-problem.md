---
title: 고정한 영역으로 당긴 푸아송 문제
title_en: The Poisson Problem Pulled Back to a Fixed Domain
aliases: [당긴 약한 문제, 당긴 디리클레 문제, pulled-back Poisson problem, transported weak formulation]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "49Q10", "35D30"]
level: undergrad
summary: 섭동으로 움직인 영역에서 푼 푸아송 방정식의 약한 해를 처음의 영역으로 당기면, 처음의 영역에서 계수행렬과 행렬식이 든 약한 문제의 해가 된다. 움직이는 영역의 문제가 고정된 힐베르트 공간 위의 형식과 하중의 모임으로 바뀌고, 그 형식들은 섭동이 작으면 같은 상수로 유계이고 강압적이다.
requires: [domain-perturbation, open-set-in-metric-space, derivatives-of-the-perturbation-coefficients, l2-space-of-an-open-set, multiplication-operators-on-l2-of-an-open-set, weak-derivative, sobolev-space-h1-zero, weak-solution-of-the-dirichlet-problem, poincare-friedrichs-inequality, change-of-variables-in-l2, product-and-change-of-variables-in-h1, heine-borel-in-rn, square-integrable-functions-on-an-open-set, diffeomorphism-of-open-sets, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "§3.2 Examples of tensor representations, Non-homogeneous Dirichlet problem, 식 (3.13), (3.14) (p.10), 식 (3.18), (3.19) (p.11); §5.3 의 식 (5.31)–(5.33) (p.19)"
    checked: original
    note: "식 (3.19)가 당긴 문제이고, 그 뒤에 적힌 ξ(t) 와 A(t) 가 이 항목의 δ(t) 와 A(t) 이다. 출처는 섭동한 영역에서 변수를 바꾸면 이 식이 된다고만 적는다. 이 항목은 경계값을 0 으로 두고(출처의 g 가 0 인 경우), 두 문제가 같다는 것과 상수를 밝힌 어림을 증명한다. 출처는 f 를 제곱적분가능한 함수로 두고 이 항목은 연속함수로 둔다. 출처는 §5.3 의 다른 문제에서 A(t) 가 작은 t 에서 위아래로 고르게 유계라는 것으로 당긴 해의 노름을 t 에 관계없는 상수로 어림하는데, (4)의 고른 어림이 같은 종류의 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega$는 $\mathbb{R}^n$의 유계 [[open-set-in-metric-space|열린집합]]이다. 공집합이어도 되고 연결이 아니어도 된다. $f : \mathbb{R}^n \to \mathbb{R}$는 연속함수이다. 변형장 $V$, 섭동 $T_t$, $M_V$는 [[domain-perturbation|영역의 섭동]], 행렬식 $\delta(t)$와 계수행렬 $A(t)$는 [[derivatives-of-the-perturbation-coefficients|섭동의 행렬식과 계수행렬]]의 것이다. $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathsf{M}_g$와 $\mathsf{M}_A$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]], $\mathsf{D}u$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], 약한 해는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 것이다. $\mathbb{R}^n$에서 정한 연속함수 $h$에 대하여 $J_\Omega h$와 $\mathsf{M}_h$는 $h$를 $\Omega$로 제한한 함수의 것이다. $\Omega$가 유계이므로 그 제한은 유계이다.

$\mathbf{H}^1_0(\Omega)$에는 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)의 내적 $\langle \mathsf{D}v, \mathsf{D}w \rangle$를 준다. 이것으로 $\mathbf{H}^1_0(\Omega)$는 힐베르트 공간이고, $v$의 노름은 $\lVert \mathsf{D}v \rVert$이다. 어떤 $j$와 실수 $\alpha$에 대하여 $\Omega$의 모든 점에서 $\alpha < x_j < \alpha + d$인 양수 $d$를 하나 정한다.

$|t|\,M_V < 1$인 실수 $t$에 대하여 $\Omega_t = T_t(\Omega)$로 쓴다. $u_t \in \mathbf{H}^1_0(\Omega_t)$는 $\Omega_t$에서 $-\operatorname{lap} u = J_{\Omega_t} f$의 디리클레 문제의 약한 해이고 $u = u_0$이다. $v, w \in \mathbf{H}^1_0(\Omega)$에 대하여
$$
\begin{aligned}
a_t(v, w) &= \langle \mathsf{M}_{A(t)}\mathsf{D}v, \mathsf{D}w \rangle, \\
\ell_t(w) &= \langle J_\Omega\bigl((f \circ T_t)\,\delta(t)\bigr), w \rangle
\end{aligned}
$$
로 둔다. $A(0)$은 단위행렬이므로 $a_0(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$이다. 미지의 원소를 $a_t$의 첫째 자리에 쓴다. 디리클레 문제의 약한 해의 형식 $a$는 시험하는 원소를 첫째 자리에 쓰므로, $\Omega$에서 계수가 $(A(t), 0)$인 그 형식과는 $a(w, v) = a_t(v, w)$의 관계에 있다.

1. (당김) $T_t$를 $\Omega$로 제한한 사상 $\Omega \to \Omega_t$에 의한 [[change-of-variables-in-l2|당김]]을 $T_t^*$로 쓰면, $T_t^*$는 $\mathbf{H}^1_0(\Omega_t)$에서 $\mathbf{H}^1_0(\Omega)$로의 선형 전단사이다. 모든 $v, w \in \mathbf{H}^1_0(\Omega_t)$에서
   $$
   \begin{aligned}
   \langle \mathsf{D}v, \mathsf{D}w \rangle &= a_t(T_t^*v, T_t^*w), \\
   \langle J_{\Omega_t} f, w \rangle &= \ell_t(T_t^*w)
   \end{aligned}
   $$
   이다.
2. (두 문제는 같다) $v \in \mathbf{H}^1_0(\Omega_t)$라 하자. $v = u_t$인 것은 정확히 $\hat{v} = T_t^*v$가 모든 $w \in \mathbf{H}^1_0(\Omega)$에서
   $$
   a_t(\hat{v}, w) = \ell_t(w)
   $$
   를 만족할 때이다. 따라서 $\hat{u}_t = T_t^*u_t$는 이 등식을 만족하는 $\mathbf{H}^1_0(\Omega)$의 하나뿐인 원소이고 $\hat{u}_0 = u$이다.
3. (값의 이동)
   - (i) $\lVert \mathsf{D}u_t \rVert^2 = a_t(\hat{u}_t, \hat{u}_t)$이고 $\langle u_t, J_{\Omega_t} f \rangle = \ell_t(\hat{u}_t)$이다.
   - (ii) $g : \mathbb{R}^n \to \mathbb{R}$가 연속이면, $e = \hat{u}_t - J_\Omega(g \circ T_t)$로 쓸 때
     $$
     \begin{aligned}
     &\lVert u_t - J_{\Omega_t} g \rVert^2 \\
     &\quad = \langle \mathsf{M}_{\delta(t)}e, e \rangle
     \end{aligned}
     $$
     이다.
4. (고른 어림) $V$만으로 정해지는 양수 $t_0$이 있어 $t_0M_V < 1$이고, $|t| \le t_0$인 모든 $t$와 모든 $v, w \in \mathbf{H}^1_0(\Omega)$에서
   $$
   \begin{gathered}
   a_t(v, v) \ge \tfrac14\lVert \mathsf{D}v \rVert^2, \\
   |a_t(v, w)| \le 4\lVert \mathsf{D}v \rVert\,\lVert \mathsf{D}w \rVert, \\
   \lVert \mathsf{D}\hat{u}_t \rVert \le \frac{8d}{\pi}\lVert J_\Omega(f \circ T_t) \rVert
   \end{gathered}
   $$
   이다.
:::

:::english
Let $n$ be a natural number and $\Omega$ a bounded open subset of $\mathbb{R}^n$; it may be empty and need not be connected. Let $f : \mathbb{R}^n \to \mathbb{R}$ be continuous. The deformation field $V$, the perturbation $T_t$ and $M_V$ are those of the entry on perturbations of a domain, and $\delta(t)$ and $A(t)$ are the determinant and the coefficient matrix of the perturbation. The element $J_\Omega h$ given by a function, the multiplication operators $\mathsf{M}_g$ and $\mathsf{M}_A$, the weak gradient $\mathsf{D}u$, the space $\mathbf{H}^1_0(\Omega)$ and weak solutions are those of the course on Sobolev spaces. For a continuous function $h$ on $\mathbb{R}^n$, $J_\Omega h$ and $\mathsf{M}_h$ refer to the restriction of $h$ to $\Omega$, which is bounded because $\Omega$ is bounded.

Give $\mathbf{H}^1_0(\Omega)$ the inner product $\langle \mathsf{D}v, \mathsf{D}w \rangle$ of the Poincaré–Friedrichs inequality. With it $\mathbf{H}^1_0(\Omega)$ is a Hilbert space and the norm of $v$ is $\lVert \mathsf{D}v \rVert$. Fix $d > 0$ such that, for some $j$ and some real $\alpha$, $\alpha < x_j < \alpha + d$ at every point of $\Omega$.

For real $t$ with $|t|\,M_V < 1$ write $\Omega_t = T_t(\Omega)$. Let $u_t \in \mathbf{H}^1_0(\Omega_t)$ be the weak solution of the Dirichlet problem for $-\operatorname{lap} u = J_{\Omega_t} f$ in $\Omega_t$, and $u = u_0$. For $v, w \in \mathbf{H}^1_0(\Omega)$ put
$$
\begin{aligned}
a_t(v, w) &= \langle \mathsf{M}_{A(t)}\mathsf{D}v, \mathsf{D}w \rangle, \\
\ell_t(w) &= \langle J_\Omega\bigl((f \circ T_t)\,\delta(t)\bigr), w \rangle .
\end{aligned}
$$
Since $A(0)$ is the identity matrix, $a_0(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$. The unknown is written in the first slot of $a_t$. The form $a$ of the entry on weak solutions of the Dirichlet problem has the test element in the first slot, so that for the coefficients $(A(t), 0)$ on $\Omega$ it satisfies $a(w, v) = a_t(v, w)$.

1. (Pullback) Let $T_t^*$ be the pullback by the restriction $\Omega \to \Omega_t$ of $T_t$. Then $T_t^*$ is a linear bijection from $\mathbf{H}^1_0(\Omega_t)$ onto $\mathbf{H}^1_0(\Omega)$, and for all $v, w \in \mathbf{H}^1_0(\Omega_t)$
   $$
   \begin{aligned}
   \langle \mathsf{D}v, \mathsf{D}w \rangle &= a_t(T_t^*v, T_t^*w), \\
   \langle J_{\Omega_t} f, w \rangle &= \ell_t(T_t^*w) .
   \end{aligned}
   $$
2. (The two problems are the same) Let $v \in \mathbf{H}^1_0(\Omega_t)$. Then $v = u_t$ if and only if $\hat{v} = T_t^*v$ satisfies
   $$
   a_t(\hat{v}, w) = \ell_t(w)
   $$
   for every $w \in \mathbf{H}^1_0(\Omega)$. Hence $\hat{u}_t = T_t^*u_t$ is the only element of $\mathbf{H}^1_0(\Omega)$ satisfying this equation, and $\hat{u}_0 = u$.
3. (Transport of values)
   - (i) $\lVert \mathsf{D}u_t \rVert^2 = a_t(\hat{u}_t, \hat{u}_t)$ and $\langle u_t, J_{\Omega_t} f \rangle = \ell_t(\hat{u}_t)$.
   - (ii) If $g : \mathbb{R}^n \to \mathbb{R}$ is continuous and $e = \hat{u}_t - J_\Omega(g \circ T_t)$, then
     $$
     \begin{aligned}
     &\lVert u_t - J_{\Omega_t} g \rVert^2 \\
     &\quad = \langle \mathsf{M}_{\delta(t)}e, e \rangle .
     \end{aligned}
     $$
4. (Uniform bounds) There is $t_0 > 0$, determined by $V$ alone, such that $t_0M_V < 1$ and, for all $|t| \le t_0$ and all $v, w \in \mathbf{H}^1_0(\Omega)$,
   $$
   \begin{gathered}
   a_t(v, v) \ge \tfrac14\lVert \mathsf{D}v \rVert^2, \\
   |a_t(v, w)| \le 4\lVert \mathsf{D}v \rVert\,\lVert \mathsf{D}w \rVert, \\
   \lVert \mathsf{D}\hat{u}_t \rVert \le \frac{8d}{\pi}\lVert J_\Omega(f \circ T_t) \rVert .
   \end{gathered}
   $$
:::

## 직관

고무판에 그린 그림을 생각해 봅시다. 판을 조금 잡아당기면 그림이 놓인 자리는 달라지지만, 그림의 점마다 어느 점이 옮겨 온 것인지는 알고 있습니다. 그러니 새 자리에서 잰 값을 처음의 점에 적어 두면 모든 것을 처음의 판 위에서 읽을 수 있습니다. 그렇게 옮겨 적은 해가 $\hat{u}_t$입니다.

옮겨 적는 데에는 값이 듭니다. 넓이가 늘어난 비율 $\delta(t)$가 적분마다 붙고, 기울기는 늘어난 방향으로 작아지므로 두 기울기의 내적에는 행렬 $A(t)$가 끼어듭니다. 그 대신 해를 찾는 공간이 $t$에 따라 바뀌지 않습니다. $u_t$와 $u$는 서로 다른 영역의 것이어서 뺄 수 없지만 $\hat{u}_t$와 $u$는 같은 공간의 원소여서 뺄 수 있습니다. $t$로 미분하려면 이것이 꼭 필요합니다.

## 증명

:::idea
약한 도함수의 변수변환 공식에 단위행렬을 넣으면 바로 계수행렬 $A(t)$가 나온다. 당김이 시험하는 원소의 공간을 남김없이 옮기므로 약한 꼴의 등식도 남김없이 옮겨진다.
:::

:::hint
먼저 $T_t$와 그 역함수의 야코비 행렬의 성분이 유계인지 확인하십시오. 역함수의 야코비 행렬은 $[DT_t(x)]$의 역행렬입니다.
:::

:::hint
(4)의 셋째 부등식에는 $w = \hat{u}_t$를 넣고 푸앵카레–프리드릭스 부등식을 쓰십시오.
:::

:::proof
"변환 ($k$)"는 [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의, "𝐋² 변환 ($k$)"는 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의, "곱 ($k$)"는 유계 함수를 곱하는 작용소의, "섭동 ($k$)"와 "계수 ($k$)"는 영역의 섭동과 섭동의 행렬식과 계수행렬의 번호이다.

$\mathbb{R}^n$에서 연속인 함수를 유계 열린집합 $\Omega$나 $\Omega_t$로 제한한 것은 유계이다. 폐포가 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이므로 같은 항목의 (4)를 쓸 수 있기 때문이다(공집합이면 말할 것이 없다). 그래서 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)의 (ii)에 의해 이 제한은 $\mathcal{R}^2$의 원소이고, 진술의 $J_\Omega h$와 $\mathsf{M}_h$가 정해진다. 계수 (1)에 의해 $\delta(t)$와 $A(t)$의 성분은 연속이므로 $\mathsf{M}_{\delta(t)}$와 $\mathsf{M}_{A(t)}$도 정해진다. $a_t$와 $\ell_t$는 곱 (1), (5)와 푸앵카레–프리드릭스 부등식의 (1)에 의해 $\mathbf{H}^1_0(\Omega)$의 유계인 쌍선형 형식과 유계 범함수이다. 실수 위의 내적은 대칭이므로 $\langle \mathsf{D}w, \mathsf{M}_{A(t)}\mathsf{D}v \rangle = a_t(v, w)$이고, 이것이 진술의 $a(w, v) = a_t(v, w)$이다.

**1의 증명.** 섭동 (1), (2)에 의해 $\Omega_t$는 유계 열린집합이고 $T_t$의 제한 $\Omega \to \Omega_t$는 $1$번 연속미분가능한 미분동형이다. $B = [DT_t(x)] = I_n + t[DV(x)]$라 하면 모든 $\xi \in \mathbb{R}^n$에서
$$
\begin{aligned}
(1 - |t|M_V)\lVert \xi \rVert &\le \lVert B\xi \rVert \\
&\le (1 + |t|M_V)\lVert \xi \rVert
\end{aligned}
$$
이다. 따라서 $B$의 성분의 절댓값은 $1 + |t|M_V$ 이하이다. 역함수의 $T_t(x)$에서의 야코비 행렬은 $B^{-1}$이고([[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (1)), 위의 왼쪽 부등식에 $\xi = B^{-1}\eta$를 넣으면 $\lVert B^{-1}\eta \rVert \le (1 - |t|M_V)^{-1}\lVert \eta \rVert$이므로 그 성분도 유계이다. 그래서 $T_t$는 변환 (2)의 가정을 만족하고 $T_t^*$는 $\mathbf{H}^1(\Omega_t)$에서 $\mathbf{H}^1(\Omega)$로의 선형 전단사이다. 공간 𝐇¹₀(Ω)의 (4)에 의해 이것은 $\mathbf{H}^1_0(\Omega_t)$를 $\mathbf{H}^1_0(\Omega)$ 위로 옮긴다.

첫 등식은 변환 (3)에서 행렬값 함수 $A$를 단위행렬로 둔 것이다. $\det B = \delta(t)(x) > 0$이므로 그곳의 행렬은 $\delta(t)(x)\,B^{-1}(B^{-1})^T = A(t)(x)$이다. 둘째 등식은 𝐋² 변환 (2)의 (i)과 곱 (1)에 의해
$$
\begin{aligned}
&\langle J_{\Omega_t} f, w \rangle \\
&\quad = \langle \mathsf{M}_{\delta(t)}J_\Omega(f \circ T_t), T_t^*w \rangle \\
&\quad = \ell_t(T_t^*w)
\end{aligned}
$$
이다.

**2의 증명.** 디리클레 문제의 약한 해의 (1)에 의해 $v = u_t$인 것은 정확히 모든 $w' \in \mathbf{H}^1_0(\Omega_t)$에서 $\langle \mathsf{D}w', \mathsf{D}v \rangle = \langle w', J_{\Omega_t} f \rangle$일 때이다. (1)에 의해 이 등식은 $a_t(\hat{v}, T_t^*w') = \ell_t(T_t^*w')$과 같고, $w'$이 $\mathbf{H}^1_0(\Omega_t)$ 전체를 움직일 때 $T_t^*w'$은 $\mathbf{H}^1_0(\Omega)$ 전체를 움직인다. 그러므로 진술의 동치가 나온다. 등식을 만족하는 $\hat{v} \in \mathbf{H}^1_0(\Omega)$는 어느 것이나 $T_t^*v$ 꼴이고 그때 $v = u_t$이므로 하나뿐이다. $T_0$은 항등함수이므로 $\hat{u}_0 = u$이다.

**3의 증명.** (i)은 (1)의 두 등식에 $v = w = u_t$를 넣은 것이다. (ii) $T_t^*(u_t - J_{\Omega_t} g) = \hat{u}_t - J_\Omega(g \circ T_t) = e$이므로 𝐋² 변환 (2)의 (i)에서 나온다.

**4의 증명.** 계수 (4)의 $t_0$을 잡는다. 첫 부등식은 곱 (5)의 (iii)이고, 둘째 부등식은 곱 (5)의 (ii)와 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에서 나온다. $\delta(t) \le 2$이므로 곱 (1)과 푸앵카레–프리드릭스 부등식의 (1)에 의해
$$
\begin{aligned}
&\tfrac14\lVert \mathsf{D}\hat{u}_t \rVert^2 \le a_t(\hat{u}_t, \hat{u}_t) = \ell_t(\hat{u}_t) \\
&\quad \le 2\lVert J_\Omega(f \circ T_t) \rVert\,\lVert \hat{u}_t \rVert \\
&\quad \le \frac{2d}{\pi}\lVert J_\Omega(f \circ T_t) \rVert\,\lVert \mathsf{D}\hat{u}_t \rVert
\end{aligned}
$$
이다. $\lVert \mathsf{D}\hat{u}_t \rVert = 0$이면 셋째 부등식은 분명하고, 아니면 양변을 $\frac14\lVert \mathsf{D}\hat{u}_t \rVert$로 나눈다.
:::

## 예시와 반례

:::example[구간을 늘리는 경우]
$n = 1$이고 $\Omega$는 $0 < x_1 < 1$인 점의 집합, $f = 1$이며 $\Omega$를 품는 열린집합에서 $V(x) = x$라 합시다. $\Omega_t$는 $0 < x_1 < 1 + t$인 점의 집합이고 $u_t$는 $\frac12x_1(1 + t - x_1)$이 주는 원소입니다. 당긴 해는
$$
\hat{u}_t = J_\Omega\bigl(\tfrac12(1 + t)^2x_1(1 - x_1)\bigr)
$$
입니다. 한편 $\Omega$에서 $\delta(t) = 1 + t$이고 $A(t) = (1 + t)(1 + t)^{-2} = (1 + t)^{-1}$이므로, 당긴 문제는 $-(1 + t)^{-1}v'' = 1 + t$입니다. 위의 함수의 이계도함수가 $-(1 + t)^2$이므로 맞습니다.
:::

:::counterexample[계수행렬을 빼고 당긴 경우]
앞의 예에서 하중에만 $\delta(t)$를 곱하고 계수행렬을 단위행렬로 두면 $-v'' = 1 + t$이고, 그 해는 $\frac12(1 + t)x_1(1 - x_1)$입니다. $t \ne 0$이면 당긴 해와 다릅니다. $t$에 대한 변화의 빠르기도 $\frac12x_1(1 - x_1)$이 되어 실제 값의 절반밖에 되지 않습니다.
:::

:::remark[평면에서 고르게 늘릴 때]
$n = 2$이고 $\Omega$에서 $V(x) = x$이면 $\delta(t) = (1 + t)^2$이고 $A(t)$는 단위행렬입니다. 이때에는 하중만 바뀝니다. 평면에서 모든 방향으로 똑같이 늘리면 넓이가 늘어난 비율과 기울기가 작아진 비율이 서로 지워지기 때문입니다.
:::

## 확인 질문

:::check[Ω 에서 V 가 상수벡터 b 이면 당긴 문제는 무엇이 되는가?]
$\Omega$에서 $DV(x)$가 영사상이므로 $\delta(t) = 1$이고 $A(t)$는 단위행렬입니다. 그래서 $\hat{u}_t$는 $\Omega$에서 $x$에서의 값이 $f(x + tb)$인 함수를 하중으로 둔 푸아송 문제의 약한 해입니다. $f$가 상수함수이면 $\hat{u}_t = u$입니다.
:::

:::check[경계 ∂Ω 의 모든 점에서 V 가 영벡터이면 당긴 해는 늘 u 와 같은가?]
아닙니다. 이때 $\Omega_t = \Omega$이므로 $u_t = u$이지만, $\hat{u}_t = T_t^*u$는 $u$를 $T_t$와 합성한 것입니다. $\Omega$의 안쪽에서 $V$가 영벡터가 아니면 달라질 수 있습니다. 바뀌지 않은 것은 해이고, 바뀐 것은 해의 값을 적어 두는 점입니다.
:::
