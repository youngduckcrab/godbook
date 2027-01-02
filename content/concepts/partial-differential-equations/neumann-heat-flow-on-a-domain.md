---
title: 노이만 조건의 열흐름
title_en: The Heat Flow with the Neumann Condition
aliases: [단열된 영역의 열방정식, 노이만 열흐름, 열의 보존과 평균으로의 수렴, Neumann heat flow, insulated boundary, convergence to the mean]
kind: theorem
field: partial-differential-equations
msc: ["35K20", "35K05", "35B40"]
level: grad
summary: "경계로 열이 새지 않는 유계 영역의 온도는 노이만 고유함수의 급수이다. 열의 총량은 변하지 않고, 영역이 연결이면 온도는 처음 온도의 평균으로 지수적으로 빨리 다가간다. 경계가 거칠면 법선 방향의 도함수가 없을 수 있으므로 단열 조건은 시험함수로 적는다."
requires: [euclidean-metric-on-rn, open-set-in-metric-space, connected-space, compact-operator, heat-equation-in-n-variables, smooth-map-on-a-subset, square-integrable-functions-on-an-open-set, integral-on-an-open-set, iterated-integrals-on-open-sets, l2-space-of-an-open-set, weak-derivative, sobolev-space-h1, chain-rule-in-h1, lipschitz-functions-of-l2-elements, neumann-problem-in-weak-form, neumann-eigenvalues, smoothness-of-eigenfunctions, orthonormal-basis-of-a-hilbert-space, divergence-theorem-on-balls-in-rn, volume-of-the-n-ball, interior-regularity-for-the-heat-equation, uniform-convergence-and-derivative, dirichlet-eigenvalues-of-a-bounded-open-set, heat-equation-on-an-interval]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 5, Neumann Laplacian (pp.35–36)"
    checked: original
    note: "출처는 립시츠 경계를 갖는 유계 영역에서 노이만 고윳값의 목록과 고유함수를 얻는다. 진술의 틀은 그 고유함수로 펼친 열흐름의 표준적인 성질이고, 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이며, 포함사상 $\mathbf{H}^1(\Omega) \to \mathbf{L}^2(\Omega)$가 [[compact-operator|콤팩트 작용소]]라고 가정한다. 상자와 평면의 원판, 고리는 이 가정을 만족한다([[neumann-problem-in-weak-form|약한 꼴의 노이만 문제]]). $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], 평균 $\overline{h} = \langle h, J_\Omega1 \rangle/\lVert J_\Omega1 \rVert^2$과 $\langle \mathsf{D}v, \mathsf{D}w \rangle$는 노이만 문제 항목의 것이다. 열방정식의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]], 매끄럽다는 것은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], $\mathcal{R}^2(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], 약한 도함수는 [[weak-derivative|약한 도함수]]의 것이다. 원소 사이의 $\le$는 [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 (4)의 것이고, 실수 $m$에 대하여 $m \le h$는 $mJ_\Omega1 \le h$라는 뜻이다.

$(\mu_k)_{k \in \mathbb{N}}$은 $\Omega$의 [[neumann-eigenvalues|노이만 고윳값]]을 중복도만큼 되풀이하여 작은 것부터 늘어놓은 것이고, $(e_k)$는 그 항목의 (1)의 고유벡터로 $\mathbf{L}^2(\Omega)$의 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이다. $U_k$는 $J_\Omega U_k = e_k$인 매끄러운 함수이다([[smoothness-of-eigenfunctions|고유함수의 매끄러움]]의 (1)과 (2)의 (i)).

$h \in \mathbf{L}^2(\Omega)$이고 $a_k = \langle h, e_k \rangle$라 하자. $t \ge 0$에서
$$
u(t) = \sum_{k=1}^{\infty} e^{-\mu_kt}a_k\,e_k \in \mathbf{L}^2(\Omega)
$$
로 둔다. $u(0) = h$이다. $u$를 $h$의 **노이만 열흐름**이라 한다. 다음이 성립한다.

1. (**해**)
   - (i) 급수 $U(x, t) = \sum_{k=1}^{\infty} e^{-\mu_kt}a_kU_k(x)$는 $\Omega \times (0, \infty)$의 콤팩트 집합마다 고르게 수렴하고, $U$는 매끄러운 열방정식의 해이며, $t > 0$이면 $U(\cdot, t) \in \mathcal{R}^2(\Omega)$이고 $J_\Omega U(\cdot, t) = u(t)$이다.
   - (ii) $t$를 $u(t)$로 보내는 함수 $[0, \infty) \to \mathbf{L}^2(\Omega)$는 연속이다. $t > 0$이면 $u(t) \in \mathbf{H}^1(\Omega)$이고, 모든 $v \in \mathbf{H}^1(\Omega)$에서
     $$
     \begin{aligned}
     &\frac{d}{dt}\langle v, u(t) \rangle \\
     &\quad + \langle \mathsf{D}v, \mathsf{D}u(t) \rangle = 0
     \end{aligned}
     $$
     이다.
   - (iii) (ii)의 성질을 모두 갖고 $0$에서의 값이 $h$인 함수 $[0, \infty) \to \mathbf{L}^2(\Omega)$는 $u$뿐이다.
2. (**열의 보존과 평균으로의 수렴**) 모든 $t \ge 0$에서 $\overline{u(t)} = \overline{h}$이다. $\Omega$가 [[connected-space|연결]]이면 $\mu_2 > 0$이고
   $$
   \begin{aligned}
   &\lVert u(t) - \overline{h}\,J_\Omega1 \rVert \\
   &\quad \le e^{-\mu_2t}\,\lVert h - \overline{h}\,J_\Omega1 \rVert
   \end{aligned}
   $$
   이다.
3. (**값의 범위**) 실수 $m$, $M$이 $m \le h \le M$을 만족하면, 모든 $t > 0$과 $x \in \Omega$에서 $m \le U(x, t) \le M$이다.
4. (**상자**) $\Omega = Q = \{x : 0 < x_j < \ell_j\}$이고 $C_m(x) = \prod_{j=1}^{n}\cos(\pi m_jx_j/\ell_j)$가 $0$ 이상인 정수의 열 $m = (m_1, \dots, m_n)$의 코사인의 곱이라 하자. $|m|_\ell^2 = \pi^2\sum_{j=1}^{n}m_j^2/\ell_j^2$, $b_m = \langle h, J_QC_m \rangle/\lVert J_QC_m \rVert^2$으로 쓰면 $x \in Q$, $t > 0$에서
   $$
   U(x, t) = \sum_m b_m\,e^{-|m|_\ell^2t}\,C_m(x)
   $$
   이다. 오른쪽은 $\mathbb{R}^n \times (0, \infty)$의 콤팩트 집합마다 고르게 수렴하여 거기서 매끄러운 열방정식의 해가 되고, $t > 0$이고 $x_j = 0$이거나 $x_j = \ell_j$이면 그 해의 $x_j$에 대한 편도함수는 $0$이다.
:::

:::english
Let $n$ be a natural number and $\Omega$ a nonempty bounded open subset of $\mathbb{R}^n$ for which the inclusion $\mathbf{H}^1(\Omega) \to \mathbf{L}^2(\Omega)$ is a compact operator; boxes, and discs and annuli in the plane, have this property. Let $\overline{h}$ denote the mean of $h \in \mathbf{L}^2(\Omega)$. Let $(\mu_k)$ be the Neumann eigenvalues of $\Omega$ in increasing order with multiplicity, $(e_k)$ an orthonormal basis of $\mathbf{L}^2(\Omega)$ of eigenvectors, and $U_k$ the smooth function with $J_\Omega U_k = e_k$.

Let $h \in \mathbf{L}^2(\Omega)$, $a_k = \langle h, e_k \rangle$, and $u(t) = \sum_k e^{-\mu_kt}a_ke_k$ for $t \ge 0$, so that $u(0) = h$. We call $u$ the **Neumann heat flow** of $h$. The following hold.

1. (**Solution**)
   - (i) The series $U(x, t) = \sum_k e^{-\mu_kt}a_kU_k(x)$ converges uniformly on compact subsets of $\Omega \times (0, \infty)$; $U$ is a smooth solution of the heat equation, and for $t > 0$ we have $U(\cdot, t) \in \mathcal{R}^2(\Omega)$ and $J_\Omega U(\cdot, t) = u(t)$.
   - (ii) The function $u : [0, \infty) \to \mathbf{L}^2(\Omega)$ is continuous. For $t > 0$ we have $u(t) \in \mathbf{H}^1(\Omega)$, and $\frac{d}{dt}\langle v, u(t) \rangle + \langle \mathsf{D}v, \mathsf{D}u(t) \rangle = 0$ for all $v \in \mathbf{H}^1(\Omega)$.
   - (iii) $u$ is the only function $[0, \infty) \to \mathbf{L}^2(\Omega)$ with the properties in (ii) and the value $h$ at $0$.
2. (**Conservation of heat and convergence to the mean**) $\overline{u(t)} = \overline{h}$ for all $t \ge 0$. If $\Omega$ is connected, then $\mu_2 > 0$ and $\lVert u(t) - \overline{h}J_\Omega1 \rVert \le e^{-\mu_2t}\lVert h - \overline{h}J_\Omega1 \rVert$.
3. (**Range of values**) If $m \le h \le M$ with real $m$, $M$, then $m \le U(x, t) \le M$ for all $t > 0$ and $x \in \Omega$.
4. (**Boxes**) Let $\Omega = Q = \{x : 0 < x_j < \ell_j\}$, let $C_m(x) = \prod_j\cos(\pi m_jx_j/\ell_j)$ for sequences $m$ of $n$ nonnegative integers, $|m|_\ell^2 = \pi^2\sum_jm_j^2/\ell_j^2$ and $b_m = \langle h, J_QC_m \rangle/\lVert J_QC_m \rVert^2$. Then $U(x, t) = \sum_m b_me^{-|m|_\ell^2t}C_m(x)$ for $x \in Q$, $t > 0$. The right-hand side converges uniformly on compact subsets of $\mathbb{R}^n \times (0, \infty)$ to a smooth solution of the heat equation there, and its partial derivative in $x_j$ vanishes when $t > 0$ and $x_j = 0$ or $x_j = \ell_j$.
:::

## 직관

경계를 완전히 감싸 열이 드나들지 못하게 한 물체입니다. 안에서는 뜨거운 곳에서 찬 곳으로 열이 옮겨 가기만 하므로 총량은 그대로이고, 오래 두면 온도가 고르게 됩니다. (2)의 두 문장이 이것입니다. 고르게 되는 빠르기는 $0$이 아닌 첫 노이만 고윳값 $\mu_2$가 정합니다. 디리클레 문제에서는 모든 열이 빠져나가 온도가 $0$으로 갔지만, 여기서는 고윳값 $0$의 부분이 줄어들지 않고 남습니다.

"경계를 가로지르는 열이 없다"는 말은 보통 법선 방향의 도함수가 $0$이라고 적습니다. 그런데 경계에 법선이 없는 곳이 있거나 해가 경계까지 미분가능하지 않으면 그 말은 뜻을 잃습니다. (1)의 (ii)의 식은 그 말을 대신합니다. $v$가 경계에서 $0$이라고 요구하지 않는 것이 중요합니다. 모든 것이 경계까지 매끄러우면 부분적분이 경계의 항을 내놓고, 그 항이 모든 $v$에서 사라져야 하므로 법선 도함수가 $0$이 됩니다. 그래서 단열 조건은 식에 이미 들어 있습니다.

## 증명

:::idea
안쪽의 고른 수렴은 디리클레 때와 달리 고유함수의 크기를 경계까지 누르지 않고 얻는다. $U_k(x)\cosh(\sqrt{\mu_k}\,s)$가 $n + 1$변수의 조화함수이므로 급수의 토막 전체에 평균값 성질을 한꺼번에 쓴다. (3)은 $M$을 넘는 부분을 재는 양이 늘지 않는다는 것이다.
:::

:::hint
유한합 $\sum_kb_kU_k(x)\cosh(\sqrt{\mu_k}\,s)$의 공 위의 평균을 코시–슈바르츠 부등식으로 눌러라. $U_k$들은 직교한다.
:::

:::hint
$\cosh(\sqrt{\mu}\,d)e^{-\mu t} \le e^{\sqrt{\mu}\,d - \mu t}$의 지수의 최댓값은 얼마인가?
:::

:::hint
(3)에서 $s \le 0$이면 $0$이고 $s > 0$이면 양수인 매끄러운 편의 볼록함수 $\Psi$로 $\int_\Omega\Psi(U - M)$을 시각으로 미분하라.
:::

:::proof
$-\operatorname{lap}U_k = \mu_kU_k$이고 $\mu_k \ge 0$이다.

**(1)의 (i).** $x \in \Omega$, $d > 0$이고 닫힌 공 $C(x, d)$가 $\Omega$에 포함된다고 하자. $N < N'$과 $t > 0$에 대하여 $b_k = e^{-\mu_kt}a_k$로 두고
$$
\begin{aligned}
&W(y, s) \\
&\quad = \sum_{k=N+1}^{N'} b_kU_k(y)\cosh(\sqrt{\mu_k}\,s)
\end{aligned}
$$
라 하면 $W$는 $\Omega \times \mathbb{R}$에서 $n + 1$개의 변수의 조화함수이다. [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (3)의 (i)을 중심 $(x, 0)$, 반지름 $d$인 공에 쓴다. 이 공은 $\lVert y - x \rVert < d$, $|s| < d$인 $(y, s)$의 집합에 들므로, [[iterated-integrals-on-open-sets|반복적분]]의 (3)과 (2), 코시–슈바르츠 부등식, $U_k$들의 직교성으로
$$
\begin{aligned}
&|W(x, 0)| \\
&\ \le \frac{1}{\kappa_{n+1}d^{n+1}} \\
&\quad \cdot \int_{-d}^{d}\int_{B(x, d)} |W(y, s)|\,dy\,ds \\
&\ \le \frac{2d\,(\kappa_nd^n)^{1/2}}{\kappa_{n+1}d^{n+1}} \\
&\quad \cdot \Bigl(\sum_{k=N+1}^{N'} b_k^2\cosh^2(\sqrt{\mu_k}\,d)\Bigr)^{1/2}
\end{aligned}
$$
이다($\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]]의 것). $\cosh(\sqrt{\mu}\,d)e^{-\mu t} \le e^{\sqrt{\mu}\,d - \mu t} \le e^{d^2/(4t)}$이므로
$$
\begin{aligned}
&\Bigl|\sum_{k=N+1}^{N'} e^{-\mu_kt}a_kU_k(x)\Bigr| \\
&\ \le \frac{2\kappa_n^{1/2}}{\kappa_{n+1}}\,d^{-n/2}e^{d^2/(4t)} \\
&\quad \cdot \Bigl(\sum_{k=N+1}^{N'} a_k^2\Bigr)^{1/2}
\end{aligned}
$$
이다. $\Omega \times (0, \infty)$의 콤팩트 집합 $K$에는 $d > 0$과 $\tau > 0$이 있어 모든 $(x, t) \in K$에서 $C(x, d) \subseteq \Omega$이고 $t \ge \tau$이다. $\sum_ka_k^2 < \infty$이므로 부분합은 $K$에서 고르게 코시열이고, 급수는 $K$에서 고르게 수렴한다. 각 항은 매끄러운 해이므로 [[interior-regularity-for-the-heat-equation|열방정식의 해의 안쪽 매끄러움]]의 (2)에 의해 $U$는 매끄러운 해이다.

$t > 0$을 고정하자. $K \subseteq \Omega$가 콤팩트 조르당 가측 집합이면 $K$에서 수렴이 고르므로
$$
\begin{aligned}
\int_K U(\cdot, t)^2 &= \lim_{N \to \infty}\int_K\Bigl(\sum_{k \le N}b_kU_k\Bigr)^2 \\
&\le \sum_{k=1}^{\infty} b_k^2
\end{aligned}
$$
이고, 따라서 $U(\cdot, t) \in \mathcal{R}^2(\Omega)$이다. $\varphi \in C_c(\Omega)$이면 $\varphi$는 콤팩트 집합 밖에서 $0$이므로 $\int_\Omega U(\cdot, t)\varphi = \lim_N\sum_{k \le N}b_k\langle e_k, J_\Omega\varphi \rangle = \langle u(t), J_\Omega\varphi \rangle$이다. 𝐋² 공간 항목의 (1)에 의해 $J_\Omega U(\cdot, t) = u(t)$이다.

**(1)의 (ii).** $s, t \ge 0$이면 $\lVert u(t) - u(s) \rVert^2 = \sum_k(e^{-\mu_kt} - e^{-\mu_ks})^2a_k^2$이다. 각 항의 계수는 $1$ 이하이므로 $\sum_{k > N}a_k^2$이 작은 $N$에서 잘라 $s \to t$로 보내면 $0$으로 간다.

$t > 0$이라 하자. $\langle \mathsf{D}e_k, \mathsf{D}e_l \rangle = \mu_k\langle e_k, e_l \rangle$이고 $\mu e^{-2\mu t} \le 1/(2et)$이므로 $u(t)$의 급수의 부분합은 $\mathbf{H}^1(\Omega)$의 코시열이다. $\mathbf{H}^1(\Omega)$는 완비이므로 $u(t) \in \mathbf{H}^1(\Omega)$이고 급수는 $\mathbf{H}^1(\Omega)$에서 수렴한다. $v \in \mathbf{H}^1(\Omega)$이고 $v_k = \langle v, e_k \rangle$라 하면
$$
\begin{aligned}
\langle v, u(t) \rangle &= \sum_{k=1}^{\infty} e^{-\mu_kt}a_kv_k, \\
\langle \mathsf{D}v, \mathsf{D}u(t) \rangle &= \sum_{k=1}^{\infty} \mu_ke^{-\mu_kt}a_kv_k
\end{aligned}
$$
이다. $t \ge \tau > 0$이면 $\mu_ke^{-\mu_kt} \le 1/(e\tau)$이고 $\sum_k|a_kv_k| < \infty$이므로 둘째 급수는 $[\tau, \infty)$에서 고르게 수렴한다. [[uniform-convergence-and-derivative|고른 수렴과 미분]]의 (4)에 의해 첫째 급수를 항마다 미분할 수 있고, 식이 나온다.

**(1)의 (iii).** $w$가 그런 함수이면 $v = e_k$를 넣어 $t > 0$에서 $\frac{d}{dt}\langle e_k, w(t) \rangle = -\mu_k\langle e_k, w(t) \rangle$을 얻는다. $\langle e_k, w(t) \rangle$은 $0$까지 연속이고 $0$에서 $a_k$이므로 $e^{-\mu_kt}a_k$이다. 모든 계수가 같으므로 $w = u$이다.

**(2).** $J_\Omega1 \in \mathbf{H}^1(\Omega)$이고 그 약한 도함수는 $0$이므로 (ii)에 의해 $\langle J_\Omega1, u(t) \rangle$은 $t > 0$에서 상수이고, 연속이므로 $\langle J_\Omega1, h \rangle$이다. $\Omega$가 연결이면 노이만 고윳값의 (2)에 의해 $\mu_2 > 0$이고 $e_1$은 $J_\Omega1$의 실수배이므로 $a_1e_1 = \overline{h}J_\Omega1$이다. 따라서
$$
\begin{aligned}
&\lVert u(t) - \overline{h}J_\Omega1 \rVert^2 = \sum_{k=2}^{\infty} e^{-2\mu_kt}a_k^2 \\
&\quad \le e^{-2\mu_2t}\sum_{k=2}^{\infty} a_k^2
\end{aligned}
$$
이고 마지막 합은 $\lVert h - \overline{h}J_\Omega1 \rVert^2$이다.

**(3).** $-h$에도 쓸 수 있으므로 $h \le M$일 때 $U \le M$임을 보이면 된다. $\psi(s) = 0$($s \le 0$), $\psi(s) = \dfrac{s^3}{1 + s^3}$($s > 0$)으로 두면 $\psi$는 미분가능하고
$$
\psi'(s) = \frac{3s^2}{(1 + s^3)^2} \quad (s > 0)
$$
이므로 $0 \le \psi' \le 3$이고, $\psi'$의 도함수도 유계이므로 $\psi'$은 립시츠 연속이다. $\Psi(s) = \int_0^s\psi$라 하자. $\Psi$는 $s \le 0$에서 $0$, $s > 0$에서 양수이고 립시츠 상수가 $1$이며, 모든 실수 $a$, $b$에서
$$
\begin{aligned}
&|\Psi(b) - \Psi(a) - \psi(a)(b - a)| \\
&\quad \le \frac{3}{2}(b - a)^2
\end{aligned}
$$
이다. $w(t) = u(t) - MJ_\Omega1$, $E(t) = \langle J_\Omega1, \Psi(w(t)) \rangle$로 둔다.

$t > 0$이고 $|\eta| \le t/2$라 하자. $w(t) = J_\Omega(U(\cdot, t) - M)$이므로 위의 부등식을 점마다 쓰고 적분하면
$$
\begin{aligned}
&\bigl|E(t + \eta) - E(t) \\
&\quad - \langle \psi(w(t)), u(t + \eta) - u(t) \rangle\bigr| \\
&\ \le \frac{3}{2}\lVert u(t + \eta) - u(t) \rVert^2
\end{aligned}
$$
이다. $|e^{-\mu(t + \eta)} - e^{-\mu t}| \le |\eta|\mu e^{-\mu t/2} \le 2|\eta|/(et)$이므로 오른쪽은 $\eta^2$의 상수배 이하이다. $\Omega$가 유계이므로 [[chain-rule-in-h1|약한 도함수의 연쇄법칙]]의 (1)에 의해 $\psi(w(t)) \in \mathbf{H}^1(\Omega)$이고 $\mathsf{D}_j\psi(w(t)) = \mathsf{M}_{\psi'(w(t))}\mathsf{D}_ju(t)$이다. (1)의 (ii)에 $v = \psi(w(t))$를 넣으면
$$
\begin{aligned}
&E'(t) = -\langle \mathsf{D}\psi(w(t)), \mathsf{D}u(t) \rangle \\
&\ = -\sum_{j=1}^{n}\langle \mathsf{M}_{\psi'(w(t))}\mathsf{D}_ju(t), \\
&\qquad\qquad\quad \mathsf{D}_ju(t) \rangle \le 0
\end{aligned}
$$
이다. 마지막 부등식은 립시츠 함수와의 합성 항목의 (2)의 (iii)이다. $\Psi$의 립시츠 상수가 $1$이므로 $|E(t) - E(0)| \le \lVert J_\Omega1 \rVert\lVert u(t) - h \rVert$이고, $E$는 $0$까지 연속이다. $w(0) = h - MJ_\Omega1 \le 0$이므로 그 항목의 (4)의 (i)에 의해 $w(0) = -w(0)^-$이고, $s \ge 0$에서 $\Psi(-s) = 0$이므로 $\Psi(w(0)) = 0$, 곧 $E(0) = 0$이다. $E$는 $0$ 이상이고 늘지 않으므로 $E = 0$이다. $t > 0$에서 $\int_\Omega\Psi(U(\cdot, t) - M) = 0$이고 피적분함수는 연속이며 $0$ 이상이므로 $0$이다. 따라서 $U \le M$이다.

**(4).** 노이만 고윳값의 (6)에 의해 $J_QC_m$은 $|m|_\ell^2$의 고유벡터이고, [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)의 (ii)에 의해 이들은 직교하며 생성이 조밀하므로, $J_QC_m$을 노름으로 나눈 것을 고윳값의 차례로 늘어놓아 $(e_k)$로 쓸 수 있다. (1)의 (iii)에 의해 $u$는 고유벡터를 잡는 법에 따르지 않는다. 그러면 (1)의 (i)이 식을 준다.

$m$에서 $0$이 아닌 자리의 개수는 $n$ 이하이므로 $\lVert J_QC_m \rVert^2 \ge 2^{-n}\operatorname{vol}(Q)$이고 $|b_m| \le \lVert h \rVert(2^n/\operatorname{vol}(Q))^{1/2}$이다. $\ell$이 $\ell_j$ 가운데 가장 큰 수이면 $t \ge \tau$에서 $e^{-|m|_\ell^2t} \le \prod_je^{-\pi^2m_j^2\tau/\ell^2}$이고, 오른쪽을 모든 $m$에서 더한 것은 수렴하는 급수의 $n$제곱이다. 그러므로 급수는 $\mathbb{R}^n \times [\tau, \infty)$에서 고르게 수렴하고, 안쪽 매끄러움의 (2)를 $\mathbb{R}^n \times (0, \infty)$에 쓰면 합은 매끄러운 해이며 편도함수는 항마다 미분한 급수의 극한이다. 각 항의 $x_j$에 대한 편도함수는 $\sin(\pi m_jx_j/\ell_j)$를 인수로 가지므로 $x_j = 0$과 $x_j = \ell_j$에서 $0$이다.
:::

## 예시와 반례

:::example[양 끝을 막은 막대]
길이 $1$인 막대의 처음 온도가 $f(x) = x$라 합시다. 평균은 $\frac{1}{2}$이고, $m \ge 1$에서 $\int_0^1x\cos(m\pi x)\,dx$는 $m$이 짝수이면 $0$, 홀수이면 $-2/(m\pi)^2$입니다. 그래서
$$
\begin{aligned}
&U(x, t) = \frac{1}{2} \\
&\quad - \frac{4}{\pi^2}\sum_{m \text{ 홀수}} \frac{e^{-m^2\pi^2t}}{m^2}\cos(m\pi x)
\end{aligned}
$$
입니다. [[heat-equation-on-an-interval|구간 위의 초기–경계값 문제]]의 (5)의 해와 같은 식입니다. $x = 0$, $t = 0.1$에서 값은 $0.34894$이고 항을 하나만 쓰면 $0.34895$입니다. 찬 끝의 온도가 $0$에서 시작해 $\frac{1}{2}$까지 올라갑니다. 디리클레 문제라면 이 끝의 온도는 정해진 값에 묶여 있었을 것입니다.
:::

:::example[두 방]
$\Omega$가 떨어진 두 상자 $Q_1$, $Q_2$의 합집합이고 처음 온도가 $Q_1$에서 $1$, $Q_2$에서 $0$이라 합시다. 포함사상이 상자마다 콤팩트이므로 합집합에서도 콤팩트입니다. $h$의 약한 도함수는 $0$이므로 $u(t) = h$가 (1)의 (ii)를 만족하므로 온도는 영원히 그대로입니다. 전체 평균으로 가지 않습니다. $\mu_2 = 0$이고, 연결이라는 가정이 (2)의 둘째 문장에서 하는 일이 이것입니다. 일반의 처음 온도에서는 방마다 자기 평균으로 갑니다.
:::

:::counterexample[처음 온도의 기울기가 경계에서 0 일 필요는 없다]
위의 막대에서 $f(x) = x$의 기울기는 끝에서 $1$이고 단열 조건과 맞지 않습니다. 그래도 $t > 0$이면 (4)에 의해 끝의 기울기는 곧바로 $0$입니다. 그래서 $(x, t)$가 $(0, 0)$으로 갈 때 $\partial_1U(x, t)$의 극한은 없습니다. 극한이 있다면 $x = 0$에서의 값 때문에 $0$이어야 하고, 그러면 작은 $x_0 > 0$을 잡아 작은 모든 $t$에서 $U(x_0, t) - U(0, t) \le x_0/2$이게 할 수 있습니다. 그런데 이 해는 처음 시각까지 연속이므로 왼쪽은 $x_0$으로 갑니다. 처음 시각의 어긋남은 온도의 값이 아니라 기울기에서 나타납니다.
:::

## 확인 질문

:::check[(1)의 (ii)에서 v 를 경계에서 0 인 것으로만 제한하면 무엇을 잃나요?]
경계 조건을 잃습니다. 그러면 디리클레 열흐름도 같은 식을 만족하게 되어 (iii)의 유일성이 깨집니다. 특히 $v = J_\Omega1$을 넣을 수 없으므로 열의 보존도 나오지 않습니다.
:::

:::check[μ₂ 는 영역의 모양에 대해 무엇을 말해 주나요?]
온도가 고르게 되는 데 걸리는 시간이 대략 $1/\mu_2$입니다. 상자에서는 $\mu_2 = \pi^2/\ell^2$이고 $\ell$은 가장 긴 변이므로, 다른 변의 길이는 상관이 없고 가장 먼 거리만 셉니다. 길이를 두 배로 하면 네 배 오래 걸립니다.
:::
