---
title: 점성 흐름의 에너지 등식
title_en: The Energy Balance of Viscous Flow
aliases: [에너지 등식, 운동에너지의 소산, 점성 소산, 경계까지 고전적인 해, 대류항의 반대칭, energy equality, viscous dissipation, kinetic energy decay, skew-symmetry of the convective term]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D05", "35B45"]
level: grad
summary: 벽에서 멈춘 점성 흐름의 운동에너지는 바깥 힘이 한 일만큼 늘고 마찰로 사라지는 만큼 준다. 대류항과 압력은 에너지를 만들지도 없애지도 않는다. 힘이 없으면 에너지는 지수적으로 줄고, 그 빠르기는 라플라시안의 첫째 디리클레 고윳값으로 어림한다.
requires: [incompressible-navier-stokes-equations, newtonian-fluid-model, vorticity-equation, bounded-domain-with-smooth-boundary, divergence-theorem-on-smooth-domains, surface-integral-on-a-smooth-boundary, integral-on-an-open-set, parameter-integrals-over-open-sets, vanishing-boundary-values-criterion, l2-space-of-an-open-set, sobolev-space-h1-zero, weak-derivatives-of-classical-functions, dirichlet-eigenvalues-of-a-bounded-open-set, poincare-wirtinger-inequality-on-a-box, derivative-and-monotonicity, exponential-function, interior-and-closure]
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§10, 운동에너지의 소산에 대한 연습문제와 풀이 (pp.44–45); §14, 같은 계산 (pp.71–72)"
    checked: original
    note: "출처는 3차원에서 벽의 속도가 0 일 때 운동에너지의 미분이 −η Σ∫|grad v_i|² 임을 부분적분으로 보인다. 이 항목의 힘이 없는 (1)과 같다. 연습문제의 문장에는 그 앞의 수가 −ρη 로 적혀 있고, 풀이의 끝 식(p.45)은 −η 이다. 이 항목은 ρ = 1 로 둔다. 대류항의 적분이 0 이라는 계산도 풀이와 §14 에 있다. 지수적인 감소, 변형률 속도로 쓴 식, 움직이는 벽, 주기해의 증명은 이 사이트에서 썼다."
  - ref: ozanski-pooley-leray-review
    loc: "정리 3.4, 식 (3.6), (3.7) (pp.25–26)"
    checked: original
    note: "출처는 ν = 1 이고 힘이 없는 전체 공간 ℝ³ 의 강한 해에서 두 시각 사이의 에너지 등식을 보이고, 대류항의 적분이 0 이라는 것을 부분적분으로 얻는다. 이 항목의 (1)을 적분한 꼴과 (4)에 해당하며, 이 항목은 유계 영역의 고전적 해를 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고, $\Omega \subseteq \mathbb{R}^n$은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이며 $\hat{n}$은 그 바깥쪽 단위법벡터이다(그 항목의 $\nu$). $\overline{\Omega}$는 [[interior-and-closure|폐포]], $C^1(\overline{\Omega})$은 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]], 경계 위의 적분은 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]], $\Omega$ 위의 적분은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. 나비에–스토크스 방정식과 고전적 해, $\nu$, $f$, $Dv$, $(u \cdot \nabla)v$는 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]], $e(v) = \tfrac12(Dv + (Dv)^T)$는 [[newtonian-fluid-model|뉴턴 유체의 모형]]의 것이다.

**크기.** 벡터장 $v$의 성분이 $\overline{\Omega}$까지 연속으로 늘어날 때
$$
\begin{aligned}
\lVert v \rVert^2 &= \int_\Omega |v|^2, \\
\lVert Dv \rVert^2 &= \sum_{i=1}^{n}\sum_{j=1}^{n} \int_\Omega (\partial_jv_i)^2, \\
\lVert e(v) \rVert^2 &= \sum_{i=1}^{n}\sum_{j=1}^{n} \int_\Omega e(v)_{ij}^2
\end{aligned}
$$
로 쓴다. 뒤의 둘에서는 $\partial_jv_i$가 그렇게 늘어난다고 한다.

**경계까지 고전적인 해.** $T > 0$이라 하자. $(u, p)$가 $\Omega \times (0, T]$에서 힘이 $f$인 나비에–스토크스 방정식의 고전적 해이고 다음을 만족할 때, $(u, p)$를 $[0, T]$에서 **경계까지 고전적인 해**라 한다.

- $u$는 $\overline{\Omega} \times [0, T]$ 위의 연속함수로 늘어난다.
- $1 \le i, j \le n$에서 $\partial_ju$, $\partial_i\partial_ju$, $\partial_tu$와 $f$는 $\overline{\Omega} \times (0, T]$ 위의 연속함수로 늘어난다.
- $0 < t \le T$마다 $p(\cdot, t)$의 연속 확장은 $C^1(\overline{\Omega})$의 원소이다.

늘인 함수도 같은 글자로 쓴다. 시각 $t$의 $u$를 $u(t)$로 쓴다.

다음이 성립한다.

1. (**에너지 등식**) $(u, p)$가 경계까지 고전적인 해이고 $\partial\Omega \times [0, T]$에서 $u = 0$이면, $\lVert u(t) \rVert^2$은 $[0, T]$에서 연속이고 $(0, T]$에서 미분가능하며
   $$
   \begin{aligned}
   &\frac{d}{dt}\,\frac12\lVert u(t) \rVert^2 \\
   &\ = -\nu\lVert Du(t) \rVert^2 \\
   &\quad + \int_\Omega \langle f, u \rangle(x, t)\,dx
   \end{aligned}
   $$
   이다.
2. (**힘이 없으면 지수적으로 준다**) (1)에서 $f = 0$이고 $\Omega$가 공집합이 아니면, $\lambda_1$을 $\Omega$의 첫째 [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]]이라 할 때 $0 \le t \le T$에서
   $$
   \lVert u(t) \rVert \le e^{-\nu\lambda_1t}\lVert u(0) \rVert
   $$
   이다.
3. (**변형률 속도로 재기**) $v : \overline{\Omega} \to \mathbb{R}^n$의 성분이 $\Omega$에서 두 번 연속미분가능하고 $C^1(\overline{\Omega})$에 들며 이계 편도함수도 $\overline{\Omega}$까지 연속으로 늘어난다고 하자. $\operatorname{div} v = 0$이고 $\partial\Omega$에서 $v = 0$이면 $\lVert Dv \rVert^2 = 2\lVert e(v) \rVert^2$이다.
4. (**대류항의 반대칭**) $u$, $v$, $w$의 성분이 $C^1(\overline{\Omega})$에 들고 $\Omega$에서 $\operatorname{div} u = 0$, $\partial\Omega$에서 $\langle u, \hat{n} \rangle = 0$이면
   $$
   \begin{aligned}
   &\int_\Omega \langle (u \cdot \nabla)v, w \rangle \\
   &\quad = -\int_\Omega \langle (u \cdot \nabla)w, v \rangle
   \end{aligned}
   $$
   이다. 특히 $\int_\Omega \langle (u \cdot \nabla)v, v \rangle = 0$이다.
5. (**미끄러지듯 움직이는 벽**) $(u, p)$가 경계까지 고전적인 해이고 $\partial\Omega \times (0, T]$에서 $\langle u, \hat{n} \rangle = 0$이면, $0 < t \le T$에서
   $$
   \begin{aligned}
   &\frac{d}{dt}\,\frac12\lVert u \rVert^2 \\
   &\ = -2\nu\lVert e(u) \rVert^2 + \int_\Omega \langle f, u \rangle \\
   &\quad + \int_{\partial\Omega} \langle 2\nu\,e(u)\hat{n}, u \rangle\,d\sigma
   \end{aligned}
   $$
   이다.
6. (**주기해**) $Q = [0, 2\pi]^n$으로 쓰고 위의 적분을 모두 $Q$ 위에서 한 것으로 읽자. $(u, p)$가 구간 $I$에서의 주기해이고 $f$가 연속이며 모든 좌표에 대하여 주기가 $2\pi$이면, $I$의 모든 $t$에서 (1)의 등식이 성립한다. $v$, $w$가 연속미분가능하고 주기적이면 (4)가, $v$가 두 번 연속미분가능하고 주기적이며 $\operatorname{div} v = 0$이면 (3)이 성립한다. $f = 0$이면 $\int_Q u(x, t)\,dx$는 $t$에 따르지 않고, 그 값이 $0$이면 $s \le t$인 $I$의 원소에서
   $$
   \lVert u(t) \rVert \le e^{-\nu(t - s)/4}\lVert u(s) \rVert
   $$
   이다.
:::

:::english
Let $n$ be a natural number, $\Omega \subseteq \mathbb{R}^n$ a bounded open set with smooth boundary and $\hat{n}$ its outward unit normal (written $\nu$ in that entry). The closure $\overline{\Omega}$, the space $C^1(\overline{\Omega})$, integrals over the boundary and integrals over $\Omega$ are those of their entries. The Navier–Stokes equations, classical solutions, $\nu$, $f$, $Dv$ and $(u \cdot \nabla)v$ are those of the entry on the incompressible Navier–Stokes equations, and $e(v) = \tfrac12(Dv + (Dv)^T)$ is that of the entry on the Newtonian fluid.

**Sizes.** When the components of a vector field $v$ extend continuously to $\overline{\Omega}$ we write $\lVert v \rVert^2 = \int_\Omega |v|^2$, $\lVert Dv \rVert^2 = \sum_{i=1}^{n}\sum_{j=1}^{n} \int_\Omega (\partial_jv_i)^2$ and $\lVert e(v) \rVert^2 = \sum_{i=1}^{n}\sum_{j=1}^{n} \int_\Omega e(v)_{ij}^2$. In the last two the $\partial_jv_i$ are assumed to extend in the same way.

**Solutions that are classical up to the boundary.** Let $T > 0$. We call $(u, p)$ a **solution classical up to the boundary** on $[0, T]$ if it is a classical solution of the Navier–Stokes equations with force $f$ on $\Omega \times (0, T]$ and the following hold.

- $u$ extends to a continuous function on $\overline{\Omega} \times [0, T]$.
- For $1 \le i, j \le n$ the functions $\partial_ju$, $\partial_i\partial_ju$, $\partial_tu$ and $f$ extend to continuous functions on $\overline{\Omega} \times (0, T]$.
- For each $0 < t \le T$ the continuous extension of $p(\cdot, t)$ belongs to $C^1(\overline{\Omega})$.

The extended functions are denoted by the same letters. We write $u(t)$ for $u$ at time $t$.

The following hold.

1. (Energy equality) If $(u, p)$ is a solution classical up to the boundary and $u = 0$ on $\partial\Omega \times [0, T]$, then $\lVert u(t) \rVert^2$ is continuous on $[0, T]$ and differentiable on $(0, T]$, and $\frac{d}{dt}\,\frac12\lVert u(t) \rVert^2 = -\nu\lVert Du(t) \rVert^2 + \int_\Omega \langle f, u \rangle(x, t)\,dx$.
2. (Exponential decay without force) If $f = 0$ in (1) and $\Omega$ is nonempty, and $\lambda_1$ is the first Dirichlet eigenvalue of $\Omega$, then $\lVert u(t) \rVert \le e^{-\nu\lambda_1t}\lVert u(0) \rVert$ for $0 \le t \le T$.
3. (Measuring with the rate of strain) Let the components of $v : \overline{\Omega} \to \mathbb{R}^n$ be twice continuously differentiable in $\Omega$ and in $C^1(\overline{\Omega})$, with second derivatives that also extend continuously to $\overline{\Omega}$. If $\operatorname{div} v = 0$ and $v = 0$ on $\partial\Omega$, then $\lVert Dv \rVert^2 = 2\lVert e(v) \rVert^2$.
4. (Skew-symmetry of the convective term) Let the components of $u$, $v$, $w$ be in $C^1(\overline{\Omega})$, with $\operatorname{div} u = 0$ in $\Omega$ and $\langle u, \hat{n} \rangle = 0$ on $\partial\Omega$. Then $\int_\Omega \langle (u \cdot \nabla)v, w \rangle = -\int_\Omega \langle (u \cdot \nabla)w, v \rangle$. In particular $\int_\Omega \langle (u \cdot \nabla)v, v \rangle = 0$.
5. (Walls that slide along themselves) If $(u, p)$ is a solution classical up to the boundary and $\langle u, \hat{n} \rangle = 0$ on $\partial\Omega \times (0, T]$, then for $0 < t \le T$
   $$
   \begin{aligned}
   &\frac{d}{dt}\,\frac12\lVert u \rVert^2 \\
   &\ = -2\nu\lVert e(u) \rVert^2 + \int_\Omega \langle f, u \rangle \\
   &\quad + \int_{\partial\Omega} \langle 2\nu\,e(u)\hat{n}, u \rangle\,d\sigma.
   \end{aligned}
   $$
6. (Periodic solutions) Write $Q = [0, 2\pi]^n$ and read all the integrals above as integrals over $Q$. If $(u, p)$ is a periodic solution on an interval $I$ and $f$ is continuous with period $2\pi$ in every coordinate, then the equality in (1) holds for every $t$ in $I$. Statement (4) holds if $v$ and $w$ are continuously differentiable and periodic, and (3) holds if $v$ is twice continuously differentiable and periodic with $\operatorname{div} v = 0$. If $f = 0$, then $\int_Q u(x, t)\,dx$ does not depend on $t$, and if its value is $0$, then $\lVert u(t) \rVert \le e^{-\nu(t - s)/4}\lVert u(s) \rVert$ for $s \le t$ in $I$.
:::

## 직관

(1)은 에너지의 장부입니다. 바깥 힘이 한 일이 들어오고 마찰로 열이 된 만큼 나갑니다. 압력과 대류항은 장부에 없습니다. 대류항은 에너지를 한 곳에서 다른 곳으로 옮길 뿐이고, 압력은 부피가 변하지 않는 유체에는 일을 할 수 없습니다. 비선형항이 에너지의 식에서 사라진다는 이 사실이 나비에–스토크스 방정식의 약한 해를 세우는 이론의 출발점입니다.

(2)는 저어 놓은 커피가 멈추는 까닭입니다. 그릇이 작을수록 $\lambda_1$이 크고, $\lambda_1$은 길이의 제곱에 반비례합니다. 점성이 작으면 오래 걸립니다.

(1)의 $\nu\lVert Du \rVert^2$은 전체로는 마찰로 사라지는 에너지이지만, 한 점에서 $\nu|Du|^2$이 그 점의 마찰열인 것은 아닙니다. 통째로 도는 유체에는 마찰이 없는데도 $Du \ne 0$입니다. 점마다의 마찰열은 $2\nu|e(u)|^2$입니다. 여기서 행렬의 $|\cdot|^2$은 성분의 제곱을 모두 더한 것입니다. 벽에서 속도가 $0$이면 두 식의 적분이 같다는 것이 (3)이고, 벽이 움직이면 일반으로 다르므로 (5)에서는 $e(u)$를 씁니다. (5)의 마지막 항은 움직이는 벽이 유체를 끌면서 한 일입니다.

이 등식은 시각마다 정해진 매끄러운 해에 대한 것입니다. 그런 해가 처음 속도마다 있다는 말은 여기에 들어 있지 않습니다.

## 증명

:::idea
방정식에 $u$를 곱해 적분한다. 대류항과 압력의 항은 어떤 벡터장의 발산이고 그 벡터장은 벽을 뚫고 나가지 않는다. 점성의 항은 부분적분한다.
:::

:::hint
$\operatorname{div} u = 0$이면 $\langle (u \cdot \nabla)v, w \rangle + \langle (u \cdot \nabla)w, v \rangle$은 어떤 벡터장의 발산인가?
:::

:::proof
**4의 증명.** $\operatorname{div} u = 0$이므로
$$
\begin{aligned}
&\langle (u \cdot \nabla)v, w \rangle + \langle (u \cdot \nabla)w, v \rangle \\
&\ = u \cdot \nabla\langle v, w \rangle \\
&\ = \operatorname{div}(\langle v, w \rangle u)
\end{aligned}
$$
이다. 이 함수는 $\overline{\Omega}$까지 연속으로 늘어나므로 유계이고, [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리]]의 (1)에 의해 그 적분은 $\int_{\partial\Omega} \langle v, w \rangle\langle u, \hat{n} \rangle\,d\sigma = 0$이다. $w = v$로 두면 마지막 말이 나온다.

**미분하기.** $(u, p)$가 경계까지 고전적인 해라 하자. $|u|^2$은 콤팩트 집합 $\overline{\Omega} \times [0, T]$에서 연속이므로 유계이고, $\partial_t|u|^2 = 2\langle u, \partial_tu \rangle$는 $0 < s$인 모든 $\overline{\Omega} \times [s, T]$에서 유계이다. $\Omega$는 유계이므로 상수함수는 $\Omega$에서 절대적분가능하고, [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)에 의해 $\lVert u(t) \rVert^2$은 $[0, T]$에서 연속이며 (4)에 의해 $(0, T]$에서 미분가능하고
$$
\begin{aligned}
&\frac{d}{dt}\,\frac12\lVert u(t) \rVert^2 \\
&\ = \int_\Omega \langle u, \partial_tu \rangle \\
&\ = -\int_\Omega \langle (u \cdot \nabla)u, u \rangle \\
&\quad - \int_\Omega \langle \operatorname{grad} p, u \rangle \\
&\quad + \nu\int_\Omega \langle \operatorname{lap} u, u \rangle + \int_\Omega \langle f, u \rangle
\end{aligned}
$$
이다. $\partial\Omega$에서 $\langle u, \hat{n} \rangle = 0$이라 하자. 첫 항은 이 항목의 (4)에 의해 $0$이다. $\langle \operatorname{grad} p, u \rangle = \operatorname{div}(pu)$이므로 둘째 항도 발산 정리에 의해 $0$이다. 남은 것은 점성의 항이다.

**1의 증명.** $\partial\Omega$에서 $u = 0$이므로 성분마다 발산 정리 항목의 (3)을 쓰면 $\int_\Omega u_i\operatorname{lap} u_i = -\int_\Omega |\operatorname{grad} u_i|^2$이다. $i$에 대해 더하면 $-\lVert Du \rVert^2$이다.

**2의 증명.** $0 < t \le T$라 하자. $u_i(\cdot, t)$는 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$이며 $\Omega$에서 연속미분가능하고 편도함수가 유계이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 이 함수가 주는 [[l2-space-of-an-open-set|𝐋²의 원소]]는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]에 들고 그 약한 도함수는 $\partial_ju_i$가 준다. 디리클레 고윳값의 (1)의 (ii)에 의해 $\lambda_1\int_\Omega u_i^2 \le \int_\Omega |\operatorname{grad} u_i|^2$이고, 더하면 $\lambda_1\lVert u(t) \rVert^2 \le \lVert Du(t) \rVert^2$이다. (1)에 의해
$$
\begin{aligned}
&\frac{d}{dt}\bigl(e^{2\nu\lambda_1t}\lVert u(t) \rVert^2\bigr) \\
&\ = 2\nu e^{2\nu\lambda_1t}\bigl(\lambda_1\lVert u \rVert^2 - \lVert Du \rVert^2\bigr) \le 0
\end{aligned}
$$
이므로 괄호 안의 함수는 $(0, T]$에서 단조감소이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)), $[0, T]$에서 연속이므로 $t$에서의 값은 $0$에서의 값 이하이다.

**3의 증명.** $e(v)$는 대칭이고
$$
\begin{aligned}
&2\sum_{i=1}^{n}\sum_{j=1}^{n} e(v)_{ij}^2 \\
&\ = \sum_{i=1}^{n}\sum_{j=1}^{n} (\partial_jv_i)^2 \\
&\quad + \sum_{i=1}^{n}\sum_{j=1}^{n} \partial_jv_i\,\partial_iv_j
\end{aligned}
$$
이다. $\operatorname{div} v = 0$이면 마지막 합은 $\operatorname{div}((v \cdot \nabla)v)$이다([[vorticity-equation|소용돌이도 방정식]]의 (3)의 증명의 계산). $(v \cdot \nabla)v$는 $\partial\Omega$에서 $0$이고 그 발산은 유계이므로 적분은 $0$이다.

**5의 증명.** $i$를 고정하고 $j$번째 성분이 $2e(u)_{ij}u_i$인 벡터장을 $X_i$라 하자. $\sum_j \partial_j(2e(u)_{ij}) = \operatorname{lap} u_i + \partial_i(\operatorname{div} u) = \operatorname{lap} u_i$이므로 $\operatorname{div} X_i = u_i\operatorname{lap} u_i + \sum_j 2e(u)_{ij}\,\partial_ju_i$이다. $i$에 대해 더하면, $e(u)$가 대칭이어서 $\sum_{i,j} 2e(u)_{ij}\,\partial_ju_i = 2\sum_{i,j} e(u)_{ij}^2$이다. 발산 정리에 의해
$$
\begin{aligned}
&\int_\Omega \langle \operatorname{lap} u, u \rangle \\
&\ = \int_{\partial\Omega} \langle 2e(u)\hat{n}, u \rangle\,d\sigma - 2\lVert e(u) \rVert^2
\end{aligned}
$$
이다.

**6의 증명.** 연속미분가능하고 주기적인 벡터장의 발산을 $Q$에서 적분하면 $0$이다(소용돌이도 방정식의 증명의 $(*)$). 그러므로 위의 계산에서 경계의 적분이 모두 사라진 식이 성립한다. 점성의 항에서는 $u_i\operatorname{lap} u_i = \operatorname{div}(u_i\operatorname{grad} u_i) - |\operatorname{grad} u_i|^2$을 쓴다. $I$에 포함되는 유계인 닫힌구간 위에서 $u$와 $\partial_tu$가 $Q$에서 유계이므로 미분을 적분 안으로 넣을 수 있다.

$f = 0$이면 $\partial_tu_i = \operatorname{div}(-u_iu + \nu\operatorname{grad} u_i) - \partial_ip$이고 오른쪽은 주기적인 벡터장의 발산이므로 $\int_Q u_i$의 미분계수는 $0$이다. 그 값이 $0$이면 [[poincare-wirtinger-inequality-on-a-box|상자 위의 평균이 0인 함수의 부등식]]의 (1)을 한 변의 길이가 $2\pi$인 상자에 써서 $\lVert u \rVert^2 \le 4\lVert Du \rVert^2$을 얻는다. $u_i$가 주는 원소의 약한 도함수는 $\partial_ju_i$가 준다([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)). 따라서 $e^{\nu t/2}\lVert u(t) \rVert^2$은 (2)의 증명에서처럼 단조감소이다.
:::

## 예시와 반례

:::example[물그릇이 멈추는 데 걸리는 시간]
물이 한 변의 길이가 $10\ \mathrm{cm}$인 정육면체에 들어 있고 모든 벽이 멈춰 있다고 합시다. 정육면체는 경계가 매끄럽지 않지만 크기를 어림하는 데 씁니다. $\lambda_1 = 3\pi^2/(0.1)^2 \approx 2961\ \mathrm{m^{-2}}$이고 $\nu = 10^{-6}\ \mathrm{m^2/s}$이면 $1/(\nu\lambda_1) \approx 338\ \mathrm{s}$입니다. (2)의 어림은 속도의 크기가 여섯 분쯤마다 $1/e$ 아래로 준다고 말합니다. 실제로는 대개 더 빨리 멈춥니다. (2)에서 등호에 가까운 것은 천천히 변하는 단순한 흐름뿐이고, 대류항이 만드는 잔 소용돌이에서는 $\lVert Du \rVert$가 훨씬 크기 때문입니다.
:::

:::example[주기해의 정확한 감소]
$n = 2$에서 $u(x, t) = e^{-2\nu t}(\sin x_1\cos x_2,\ -\cos x_1\sin x_2)$와 $p(x, t) = \tfrac14e^{-4\nu t}(\cos 2x_1 + \cos 2x_2)$는 주기해입니다. $\lVert u(t) \rVert^2 = 2\pi^2e^{-4\nu t}$이고 $\lVert Du(t) \rVert^2 = 4\pi^2e^{-4\nu t}$이므로, 미분계수 $-4\nu\pi^2e^{-4\nu t}$이 정확히 $-\nu\lVert Du \rVert^2$입니다. 이 해는 (6)의 어림보다 훨씬 빨리 줄어듭니다. (6)의 지수 $1/4$은 아무 함수에나 쓰는 상자의 부등식에서 온 것이라 가장 좋은 수가 아닙니다.
:::

:::counterexample[벽이 움직이는 통]
반지름 $1$인 원판에서 $u = (-x_2, x_1)$, $p = \tfrac12|x|^2$은 통째로 도는 정상해입니다. 벽의 속도는 $0$이 아니고 벽을 따르는 방향입니다. $\lVert Du \rVert^2 = 2\pi$인데 에너지는 변하지 않으므로 (1)의 등식은 성립하지 않습니다. $e(u) = 0$이므로 (5)의 등식은 $0 = 0$으로 맞습니다. (1)과 (3)에서 벽의 속도가 $0$이라는 가정이 필요한 까닭입니다.
:::

:::counterexample[벽을 뚫고 지나가는 흐름]
구간 $\Omega = (0, 1)$에서 $u = 1$, $v(x) = x$이면 $\int_0^1 u\,v'\,v = \tfrac12$로 (4)가 깨집니다. 발산은 $0$이지만 $\langle u, \hat{n} \rangle$이 두 끝에서 $-1$과 $1$입니다. 흐름이 오른쪽 끝으로 나가면서 에너지를 가지고 나가는 것입니다.
:::

## 확인 질문

:::check[비선형항이 아주 커도 에너지가 늘지 않는 까닭은 무엇인가?]
대류항의 크기와 관계없이 $\int_\Omega \langle (u \cdot \nabla)u, u \rangle = 0$이기 때문입니다((4)). 다만 이것은 에너지에 대한 말입니다. 속도의 기울기의 크기 $\lVert Du \rVert$는 대류항 때문에 늘 수 있습니다.
:::

:::check[힘이 기울기이면 그 힘은 에너지를 늘리는가?]
벽에서 $\langle u, \hat{n} \rangle = 0$이면 늘리지 못합니다. $f = \operatorname{grad} \Phi$이면 $\int_\Omega \langle f, u \rangle = \int_\Omega \operatorname{div}(\Phi u) = 0$입니다. 막힌 그릇 속의 물은 중력만으로 계속 흐를 수 없습니다.
:::
