---
title: 주기 흐름의 푸리에 계수
title_en: Periodic Flows by Fourier Coefficients
aliases: [주기 상자의 푸리에 계수, 주기 상자의 s차 노름, 푸리에 계수의 절대합, 대류항의 푸리에 계수, 주기해의 에너지 감소, Fourier coefficients of a periodic flow, periodic Sobolev norms, Navier–Stokes equations in Fourier space, Wiener algebra norm]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "42B05", "76D05"]
level: grad
summary: 주기 상자에서 발산이 없는 벡터장을 푸리에 계수로 적고, 미분을 몇 번 했는지를 계수의 무게로 재는 노름을 정한다. 계수의 절댓값의 합과 대류항을 이 노름으로 누르고, 평면에서는 대류항이 소용돌이도의 크기를 바꾸지 않는다는 등식을 얻는다. 평균이 0 인 주기해의 에너지는 점성만큼의 비율로 줄어든다.
proof: full
requires: [finite-sum-of-reals, solenoidal-spaces, complex-conjugate, sum-of-nonnegative-terms-over-a-set, absolutely-summable-complex-function, helmholtz-leray-decomposition, incompressible-navier-stokes-equations, orthonormal-basis-of-a-hilbert-space, cauchy-schwarz-inequality, termwise-partial-differentiation-of-series, integration-by-parts, multiplication-operators-on-l2-of-an-open-set, helmholtz-decomposition-on-rn, energy-balance-of-viscous-flow, leibniz-integral-rule]
sources:
  - ref: ozanski-pooley-leray-review
    loc: "2.1절, 식 (2.11)과 그 뒤의 글 (p.16), 3.1절, 식 (3.7) (p.26)"
    checked: original
    note: "출처는 전체 공간 ℝ³ 에서 푸리에 변환에 I − ξ⊗ξ/|ξ|² 를 곱하는 사영을 쓰고, 부분적분으로 u·(u·∇)u 의 적분이 0 임을 보인다. 이 항목의 (4)의 (ii)는 뒤의 것을 주기 상자에서 두 벡터장으로 적은 것이다. 계수로 적은 진술과 상수, 모든 증명은 이 사이트에서 썼다."
  - ref: schoeffel-fluid-mechanics
    loc: "§10 (p.46), §14 (pp.73–74)"
    checked: original
    note: "출처는 2차원에서 기울기의 제곱의 적분을 미분할 때 대류항의 몫이 0 이라는 것을 소용돌이도를 늘이는 항이 없다는 것으로 설명한다. 이 항목의 (4)의 (v)에 해당하고, 예시 '평면의 등식을 눈으로 보기'는 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이고 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 틀 (P)에서 쓴다. 곧 $Q = \{x : \text{모든 } j\text{에서 } 0 < x_j < 2\pi\}$이고 $H_{\mathrm{per}}$, $V_{\mathrm{per}}$, $\mathcal{V}_{\mathrm{per}}$, $\mathbf{H}^1_{\mathrm{per}}(Q)$, $J_Q$는 그 항목의 것이다. $\Lambda$는 성분이 모두 정수이고 $0$이 아닌 벡터 $k \in \mathbb{R}^n$ 전체의 집합이다. $a, b \in \mathbb{C}^n$에 대하여 $a \cdot b = \sum_{j=1}^{n}a_jb_j$로 쓴다(켤레를 쓰지 않는다). $\overline{a}$는 성분마다의 [[complex-conjugate|켤레복소수]]이고 $|a|^2 = a \cdot \overline{a}$이다. $\Lambda$ 위의 합은 항이 $0$ 이상이면 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]], 아니면 [[absolutely-summable-complex-function|복소수값 함수의 합]]이다.

**푸리에 계수.** $u \in \mathbf{L}^2(Q)^n$과 성분이 정수인 $k \in \mathbb{R}^n$에 대하여, $i$번째 성분이
$$
\begin{aligned}
\widehat{u}_i(k) = \frac{1}{(2\pi)^n}\bigl(&\langle u_i, J_Q\cos\langle k, x \rangle \rangle \\
&- i\langle u_i, J_Q\sin\langle k, x \rangle \rangle\bigr)
\end{aligned}
$$
인 $\widehat{u}(k) \in \mathbb{C}^n$을 $u$의 **푸리에 계수**라 한다. 아래첨자가 아닌 $i$는 허수단위이다.

**$s$차 노름.** $u \in H_{\mathrm{per}}$와 실수 $s$에 대하여
$$
\begin{aligned}
\lVert u \rVert_s^2 &= (2\pi)^n\sum_{k \in \Lambda}|k|^{2s}|\widehat{u}(k)|^2, \\
\mathsf{A}(u) &= \sum_{k \in \Lambda}|\widehat{u}(k)|
\end{aligned}
$$
로 두고(둘 다 $[0, \infty]$의 값이다), $s \ge 0$이면 $V^s_{\mathrm{per}} = \{u \in H_{\mathrm{per}} : \lVert u \rVert_s < \infty\}$로 쓴다. 이 아래첨자 $s$는 미분의 횟수를 재는 것이고 $s$제곱의 적분과 관계가 없다. 오른쪽의 합이 절대수렴하면
$$
\langle u, v \rangle_s = (2\pi)^n\sum_{k \in \Lambda}|k|^{2s}\,\widehat{u}(k) \cdot \overline{\widehat{v}(k)}
$$
로 쓴다. $\lVert u \rVert_2 < \infty$이면 푸리에 계수가 $-|k|^2\widehat{u}(k)$인 $H_{\mathrm{per}}$의 원소를 $\operatorname{lap} u$로 쓴다. 자연수 $M$에 대하여
$$
\begin{aligned}
\mathcal{V}_M = \{&u \in H_{\mathrm{per}} : \\
&|k| > M\text{이면 } \widehat{u}(k) = 0\}
\end{aligned}
$$
이고, $|k| > M$인 계수를 $0$으로 바꾸는 사상 $H_{\mathrm{per}} \to \mathcal{V}_M$을 $\mathsf{T}_M$으로 쓴다.

다음이 성립한다.

1. (**계수와 노름**)
   - (i) $u$에 $(\widehat{u}(k))_{k \in \Lambda}$를 대응시키는 사상은 $H_{\mathrm{per}}$에서, $c(-k) = \overline{c(k)}$, $k \cdot c(k) = 0$, $\sum_{k \in \Lambda}|c(k)|^2 < \infty$인 $c : \Lambda \to \mathbb{C}^n$ 전체의 집합으로의 전단사이다. $\langle u, v \rangle = \langle u, v \rangle_0$이고 $\lVert u \rVert = \lVert u \rVert_0$이다.
   - (ii) $V^1_{\mathrm{per}} = V_{\mathrm{per}}$이고 그 원소에서 $\lVert \mathsf{D}u \rVert = \lVert u \rVert_1$, $(\mathsf{D}_ju)^{\wedge}(k) = ik_j\widehat{u}(k)$이다. $\lVert u \rVert_2 < \infty$이면 $\lVert \operatorname{lap} u \rVert = \lVert u \rVert_2$이고 모든 $v \in V_{\mathrm{per}}$에서 $\langle \operatorname{lap} u, v \rangle = -\langle \mathsf{D}u, \mathsf{D}v \rangle$이다.
   - (iii) $r \le s$이면 $\lVert u \rVert_r \le \lVert u \rVert_s$이고, $d \ge 0$이면 $\lVert u \rVert_s^2 \le \lVert u \rVert_{s-d}\lVert u \rVert_{s+d}$이다(오른쪽이 유한할 때).
   - (iv) $\mathcal{V}_M$은 유한차원이고 그 원소는 $\mathcal{V}_{\mathrm{per}}$의 원소가 준다. $\mathsf{T}_M$은 $H_{\mathrm{per}}$에서의 직교사영이다. $r \le s$이면 $\lVert u - \mathsf{T}_Mu \rVert_r \le M^{-(s-r)}\lVert u \rVert_s$이다.
   - (v) $g \in \mathbf{L}^2(Q)^n$이고 성분이 정수인 모든 $k$에서 $\widehat{g}(k) = 0$이면 $g = 0$이다. 그러므로 푸리에 계수가 모두 같은 두 원소는 같다.
2. (**계수의 절대합**)
   - (i) $\mathsf{A}(u)^2 \le \lVert u \rVert_1\lVert u \rVert_2$이다. $n = 2$이면 $\mathsf{A}(u)^2 \le \lVert u \rVert\lVert u \rVert_2$이기도 하다. 오른쪽이 유한할 때의 말이다.
   - (ii) $\mathsf{A}(u) < \infty$이면 $\widetilde{u}(x) = \sum_{k \in \Lambda}\widehat{u}(k)e^{i\langle k, x \rangle}$은 주기가 $2\pi$인 연속 벡터장이고 $u$를 준다. 모든 $x$에서 $|\widetilde{u}(x)| \le \mathsf{A}(u)$이다.
3. (**매끄러운 벡터장**) $u \in H_{\mathrm{per}}$에 대하여, 모든 $s \ge 0$에서 $\lVert u \rVert_s < \infty$인 것은 정확히 $u$가 주기가 $2\pi$인 매끄러운 벡터장 $\widetilde{u}$가 주는 원소일 때이다. 그때 $\operatorname{div}\widetilde{u} = 0$이고 $\operatorname{lap} u = J_Q\operatorname{lap}\widetilde{u}$이다.
4. (**대류항**) $k \in \Lambda$와 $b \in \mathbb{C}^n$에 대하여 $\Pi_kb = b - |k|^{-2}(b \cdot k)k$로 쓴다.
   - (i) $\mathsf{A}(u) < \infty$이고 $v \in V_{\mathrm{per}}$이면, 푸리에 계수가
     $$
     \begin{aligned}
     &\mathsf{B}(u, v)^{\wedge}(k) \\
     &= i\,\Pi_k\sum_{\substack{l, m \in \Lambda \\ l + m = k}}(\widehat{u}(l) \cdot k)\,\widehat{v}(m)
     \end{aligned}
     $$
     인 $\mathsf{B}(u, v) \in H_{\mathrm{per}}$가 있고 $\lVert \mathsf{B}(u, v) \rVert \le \mathsf{A}(u)\lVert v \rVert_1$이다. $\mathbb{P}$가 [[helmholtz-leray-decomposition|르레 사영]]이고 $v$가 주기가 $2\pi$인 연속미분가능한 벡터장 $\widetilde{v}$가 주는 원소이면 $\mathsf{B}(u, v) = \mathbb{P}J_Q((\widetilde{u} \cdot \nabla)\widetilde{v})$이다.
   - (ii) $\mathsf{A}(u) < \infty$이고 $v, w \in V_{\mathrm{per}}$이면 $\langle \mathsf{B}(u, v), w \rangle = -\langle \mathsf{B}(u, w), v \rangle$이고, 특히 $\langle \mathsf{B}(u, v), v \rangle = 0$이다. $\mathsf{A}(v) < \infty$이기도 하면 $|\langle \mathsf{B}(u, v), w \rangle| \le \mathsf{A}(v)\lVert u \rVert\lVert w \rVert_1$이다.
   - (iii) $s \ge 1$이고 $\lVert u \rVert_s$, $\lVert v \rVert_s$, $\mathsf{A}(u)$, $\mathsf{A}(v)$가 유한하면
     $$
     \begin{aligned}
     &\lVert \mathsf{B}(u, v) \rVert_{s-1} \\
     &\ \le 2^{s-1}\bigl(\lVert u \rVert_s\mathsf{A}(v) \\
     &\qquad\quad + \mathsf{A}(u)\lVert v \rVert_s\bigr)
     \end{aligned}
     $$
     이다. 그래서 $\lVert w \rVert_{s+1} < \infty$이면 $|\langle \mathsf{B}(u, u), w \rangle_s| \le 2^s\mathsf{A}(u)\lVert u \rVert_s\lVert w \rVert_{s+1}$이다.
   - (iv) $\lVert u \rVert_2 < \infty$이면 $\beta = |\langle \mathsf{B}(u, u), u \rangle_1|$에 대하여
     $$
     \begin{aligned}
     \beta &\le \mathsf{A}(u)\lVert u \rVert_1\lVert u \rVert_2, \\
     \beta &\le \lVert u \rVert_1^{3/2}\lVert u \rVert_2^{3/2}, \\
     \beta &\le (\lVert u \rVert\lVert u \rVert_1)^{1/2}\lVert u \rVert_2^2
     \end{aligned}
     $$
     이다.
   - (v) (**평면의 등식**) $n = 2$이고 $\lVert u \rVert_2 < \infty$이면 $\langle \mathsf{B}(u, u), u \rangle_1 = 0$이다.
5. (**계수의 방정식**) $(\widetilde{u}, p)$가 힘이 $0$인 [[incompressible-navier-stokes-equations|나비에–스토크스 방정식]]의 $\mathbb{R}^n \times I$에서의 주기해이고, 어느 시각에 모든 $i$에서 $\int_Q\widetilde{u}_i = 0$이라 하자. $u(t) = J_Q\widetilde{u}(\cdot, t)$이면 모든 $t \in I$에서 $u(t) \in H_{\mathrm{per}}$, $\lVert u(t) \rVert_2 < \infty$이고, 모든 $k \in \Lambda$에서 $\widehat{u}(k, t) = u(t)^{\wedge}(k)$는 $t$에 대하여 연속미분가능하며
   $$
   \begin{aligned}
   &\partial_t\widehat{u}(k, t) = -\nu|k|^2\widehat{u}(k, t) \\
   &\quad - \mathsf{B}(u(t), u(t))^{\wedge}(k)
   \end{aligned}
   $$
   이다.
6. (**에너지가 주는 비율**) (5)에서 $s, t \in I$, $s \le t$이면
   $$
   \lVert u(t) \rVert \le e^{-\nu(t - s)}\lVert u(s) \rVert
   $$
   이다. 지수의 $\nu$는 더 큰 수로 바꿀 수 없다.
:::

:::english
Let $n \in \{2, 3\}$ and use the frame (P) of the entry on the spaces $H$ and $V$ of divergence-free fields: $Q$ is the cube $0 < x_j < 2\pi$, and $H_{\mathrm{per}}$, $V_{\mathrm{per}}$, $\mathcal{V}_{\mathrm{per}}$, $\mathbf{H}^1_{\mathrm{per}}(Q)$, $J_Q$ are those of that entry. Let $\Lambda$ be the set of nonzero $k \in \mathbb{R}^n$ with integer components. For $a, b \in \mathbb{C}^n$ write $a \cdot b = \sum_ja_jb_j$, without conjugation. Here $\overline{a}$ is the componentwise conjugate and $|a|^2 = a \cdot \overline{a}$. Sums over $\Lambda$ are sums of nonnegative terms over a set, or else sums of absolutely summable complex functions.

**Fourier coefficients.** For $u \in \mathbf{L}^2(Q)^n$ and $k$ with integer components, the vector $\widehat{u}(k) \in \mathbb{C}^n$ with components $\widehat{u}_i(k) = (2\pi)^{-n}(\langle u_i, J_Q\cos\langle k, x \rangle \rangle - i\langle u_i, J_Q\sin\langle k, x \rangle \rangle)$ is the Fourier coefficient of $u$. An $i$ that is not a subscript is the imaginary unit.

**The norm of order $s$.** For $u \in H_{\mathrm{per}}$ and real $s$ put $\lVert u \rVert_s^2 = (2\pi)^n\sum_{k \in \Lambda}|k|^{2s}|\widehat{u}(k)|^2 \in [0, \infty]$ and $\mathsf{A}(u) = \sum_{k \in \Lambda}|\widehat{u}(k)| \in [0, \infty]$, and for $s \ge 0$ let $V^s_{\mathrm{per}} = \{u \in H_{\mathrm{per}} : \lVert u \rVert_s < \infty\}$. The subscript $s$ counts derivatives and has nothing to do with integrals of $s$-th powers. When the sum converges absolutely, write $\langle u, v \rangle_s = (2\pi)^n\sum_{k \in \Lambda}|k|^{2s}\,\widehat{u}(k) \cdot \overline{\widehat{v}(k)}$. If $\lVert u \rVert_2 < \infty$, then $\operatorname{lap} u$ is the element of $H_{\mathrm{per}}$ with Fourier coefficients $-|k|^2\widehat{u}(k)$. For a natural number $M$ let $\mathcal{V}_M$ be the set of $u \in H_{\mathrm{per}}$ with $\widehat{u}(k) = 0$ for $|k| > M$, and let $\mathsf{T}_M : H_{\mathrm{per}} \to \mathcal{V}_M$ replace the coefficients with $|k| > M$ by $0$.

The following hold.

1. (Coefficients and norms)
   - (i) The map $u \mapsto (\widehat{u}(k))_{k \in \Lambda}$ is a bijection from $H_{\mathrm{per}}$ onto the set of $c : \Lambda \to \mathbb{C}^n$ with $c(-k) = \overline{c(k)}$, $k \cdot c(k) = 0$ and $\sum_{k \in \Lambda}|c(k)|^2 < \infty$. We have $\langle u, v \rangle = \langle u, v \rangle_0$ and $\lVert u \rVert = \lVert u \rVert_0$.
   - (ii) $V^1_{\mathrm{per}} = V_{\mathrm{per}}$, and for its elements $\lVert \mathsf{D}u \rVert = \lVert u \rVert_1$ and $(\mathsf{D}_ju)^{\wedge}(k) = ik_j\widehat{u}(k)$. If $\lVert u \rVert_2 < \infty$, then $\lVert \operatorname{lap} u \rVert = \lVert u \rVert_2$ and $\langle \operatorname{lap} u, v \rangle = -\langle \mathsf{D}u, \mathsf{D}v \rangle$ for all $v \in V_{\mathrm{per}}$.
   - (iii) If $r \le s$, then $\lVert u \rVert_r \le \lVert u \rVert_s$; if $d \ge 0$, then $\lVert u \rVert_s^2 \le \lVert u \rVert_{s-d}\lVert u \rVert_{s+d}$ (when the right side is finite).
   - (iv) $\mathcal{V}_M$ is finite-dimensional and its elements are given by elements of $\mathcal{V}_{\mathrm{per}}$. The map $\mathsf{T}_M$ is the orthogonal projection in $H_{\mathrm{per}}$. If $r \le s$, then $\lVert u - \mathsf{T}_Mu \rVert_r \le M^{-(s-r)}\lVert u \rVert_s$.
   - (v) If $g \in \mathbf{L}^2(Q)^n$ and $\widehat{g}(k) = 0$ for all $k$ with integer components, then $g = 0$. Hence two elements with the same Fourier coefficients are equal.
2. (The absolute sum of the coefficients)
   - (i) $\mathsf{A}(u)^2 \le \lVert u \rVert_1\lVert u \rVert_2$. If $n = 2$, then also $\mathsf{A}(u)^2 \le \lVert u \rVert\lVert u \rVert_2$. This is meant when the right side is finite.
   - (ii) If $\mathsf{A}(u) < \infty$, then $\widetilde{u}(x) = \sum_{k \in \Lambda}\widehat{u}(k)e^{i\langle k, x \rangle}$ is a continuous vector field with period $2\pi$ that gives $u$, and $|\widetilde{u}(x)| \le \mathsf{A}(u)$ for all $x$.
3. (Smooth fields) For $u \in H_{\mathrm{per}}$, all $\lVert u \rVert_s$ with $s \ge 0$ are finite exactly when $u$ is given by a smooth vector field $\widetilde{u}$ with period $2\pi$. Then $\operatorname{div}\widetilde{u} = 0$ and $\operatorname{lap} u = J_Q\operatorname{lap}\widetilde{u}$.
4. (The convective term) For $k \in \Lambda$ and $b \in \mathbb{C}^n$ write $\Pi_kb = b - |k|^{-2}(b \cdot k)k$.
   - (i) If $\mathsf{A}(u) < \infty$ and $v \in V_{\mathrm{per}}$, there is $\mathsf{B}(u, v) \in H_{\mathrm{per}}$ with Fourier coefficients $i\,\Pi_k\sum_{l + m = k}(\widehat{u}(l) \cdot k)\,\widehat{v}(m)$, the sum being over $l, m \in \Lambda$, and $\lVert \mathsf{B}(u, v) \rVert \le \mathsf{A}(u)\lVert v \rVert_1$. If $\mathbb{P}$ is the Leray projection and $v$ is given by a continuously differentiable field $\widetilde{v}$ with period $2\pi$, then $\mathsf{B}(u, v) = \mathbb{P}J_Q((\widetilde{u} \cdot \nabla)\widetilde{v})$.
   - (ii) If $\mathsf{A}(u) < \infty$ and $v, w \in V_{\mathrm{per}}$, then $\langle \mathsf{B}(u, v), w \rangle = -\langle \mathsf{B}(u, w), v \rangle$; in particular $\langle \mathsf{B}(u, v), v \rangle = 0$. If also $\mathsf{A}(v) < \infty$, then $|\langle \mathsf{B}(u, v), w \rangle| \le \mathsf{A}(v)\lVert u \rVert\lVert w \rVert_1$.
   - (iii) If $s \ge 1$ and $\lVert u \rVert_s$, $\lVert v \rVert_s$, $\mathsf{A}(u)$, $\mathsf{A}(v)$ are finite, then $\lVert \mathsf{B}(u, v) \rVert_{s-1} \le 2^{s-1}(\lVert u \rVert_s\mathsf{A}(v) + \mathsf{A}(u)\lVert v \rVert_s)$. Hence $|\langle \mathsf{B}(u, u), w \rangle_s| \le 2^s\mathsf{A}(u)\lVert u \rVert_s\lVert w \rVert_{s+1}$ if $\lVert w \rVert_{s+1} < \infty$.
   - (iv) If $\lVert u \rVert_2 < \infty$, then $|\langle \mathsf{B}(u, u), u \rangle_1|$ is at most $\mathsf{A}(u)\lVert u \rVert_1\lVert u \rVert_2$, at most $\lVert u \rVert_1^{3/2}\lVert u \rVert_2^{3/2}$, and at most $(\lVert u \rVert\lVert u \rVert_1)^{1/2}\lVert u \rVert_2^2$.
   - (v) (The identity in the plane) If $n = 2$ and $\lVert u \rVert_2 < \infty$, then $\langle \mathsf{B}(u, u), u \rangle_1 = 0$.
5. (The equation for the coefficients) Let $(\widetilde{u}, p)$ be a periodic solution of the Navier–Stokes equations on $\mathbb{R}^n \times I$ without force, with $\int_Q\widetilde{u}_i = 0$ for all $i$ at some time. With $u(t) = J_Q\widetilde{u}(\cdot, t)$ we have $u(t) \in H_{\mathrm{per}}$ and $\lVert u(t) \rVert_2 < \infty$ for all $t \in I$, and for every $k \in \Lambda$ the coefficient $\widehat{u}(k, t) = u(t)^{\wedge}(k)$ is continuously differentiable in $t$ with $\partial_t\widehat{u}(k, t) = -\nu|k|^2\widehat{u}(k, t) - \mathsf{B}(u(t), u(t))^{\wedge}(k)$.
6. (The rate at which the energy decreases) In (5), if $s, t \in I$ and $s \le t$, then $\lVert u(t) \rVert \le e^{-\nu(t - s)}\lVert u(s) \rVert$. The $\nu$ in the exponent cannot be replaced by a larger number.
:::

## 직관

벽이 없는 주기 상자에서는 흐름을 물결로 나눌 수 있습니다. 진동수 $k$인 물결의 크기가 $\widehat{u}(k)$입니다. 이렇게 적으면 미분은 $ik_j$를 곱하는 일이 되고, 발산이 없다는 조건은 물결마다 $\widehat{u}(k)$가 $k$와 수직이라는 말이 됩니다. 압력은 $k$와 나란한 성분을 지우는 사영 $\Pi_k$ 속으로 사라집니다.

$\lVert u \rVert_s$는 $|k|$가 큰 물결에 무게를 더 주고 잰 크기입니다. $s = 0$이면 에너지의 제곱근이고, $s = 1$이면 기울기의 크기이며, $s$가 커질수록 잔물결에 민감합니다. 모든 $s$에서 유한하다는 것은 잔물결이 아주 빠르게 작아진다는 뜻이고, 그것이 매끄럽다는 말과 같습니다.

대류항은 두 물결을 곱해 새 물결을 만듭니다. 진동수 $l$과 $m$인 물결이 만나 $l + m$인 물결이 됩니다. 그래서 처음에 굵은 물결만 있어도 점점 잔물결이 생깁니다. (4)의 (ii)는 이 일이 에너지를 만들지도 없애지도 않고 옮기기만 한다는 것입니다. 점성은 진동수 $k$인 물결을 $\nu|k|^2$의 비율로 지우므로 잔물결을 빨리 지웁니다. 매끄러운 해의 이론은 옮기는 빠르기와 지우는 빠르기의 다툼입니다.

평면에서는 좋은 일이 하나 더 있습니다. $\lVert u \rVert_1$은 소용돌이도의 크기인데, 평면의 소용돌이도는 흐름에 실려 다닐 뿐 늘어나지 않습니다. 그래서 대류항은 $\lVert u \rVert_1$도 바꾸지 않습니다. 이것이 (4)의 (v)이고, 3차원에는 이런 등식이 없습니다.

## 증명

:::idea
정규직교 기저의 계수를 복소수로 묶어 푸리에 계수로 바꾼다. 절대합은 낮은 진동수와 높은 진동수로 나누어 코시–슈바르츠 부등식을 쓰고, 나누는 자리를 가장 좋게 고른다. 대류항은 두 계수의 합성곱이므로 하나는 절대합으로, 하나는 제곱합으로 누른다.
:::

:::hint
$|k|_\infty = \max_j|k_j| = m$인 $k$의 개수는 $n = 2$이면 $8m$, $n = 3$이면 $24m^2 + 2$이다.
:::

:::hint
$\widehat{u}(l) \cdot l = 0$이므로 $\widehat{u}(l) \cdot k = \widehat{u}(l) \cdot m$이다. 미분을 어느 쪽에 놓을지 고를 수 있다.
:::

:::hint
(4)의 (v)에서는 $\widehat{u}(k) = i\psi(k)(k_2, -k_1)$로 쓰고, $l + m + q = 0$인 세 진동수의 여섯 순서를 모두 더한다.
:::

:::proof
**1의 증명.** $k \in \Lambda^+$마다 공간 $H$와 $V$ 항목의 (4)의 $\alpha_k$, $\beta_k$, $\gamma$를 성분마다 쓰면 $\widehat{u}(k) = (2\pi)^{-n}\gamma^{-1}(\alpha_k(u) - i\beta_k(u))$이고, $\cos$은 짝함수, $\sin$은 홀함수이므로 $\widehat{u}(-k) = \overline{\widehat{u}(k)}$이다. $\gamma^2 = 2(2\pi)^{-n}$이므로
$$
\begin{aligned}
&(2\pi)^n\bigl(|\widehat{u}(k)|^2 + |\widehat{u}(-k)|^2\bigr) \\
&\quad = |\alpha_k(u)|^2 + |\beta_k(u)|^2
\end{aligned}
$$
이고, 두 원소의 곱에서도 같다. 그 항목의 (4)의 (i)에 의해 $H_{\mathrm{per}}$의 원소는 $k$와 수직인 $\alpha_k$, $\beta_k$의 제곱합이 유한한 모임과 하나씩 맞는다([[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]의 (2), (3)). 이것이 (i)이다. 같은 항목의 (2)의 (i)에서 고윳값이 $|k|^2$이므로 $V_{\mathrm{per}}$의 원소인 것은 정확히 $\lVert u \rVert_1 < \infty$일 때이고 $\lVert \mathsf{D}u \rVert = \lVert u \rVert_1$이다. $\mathsf{D}_ju$의 계수는 (4)의 (iv)의 식을 묶은 것이고, 내적은 $\langle \mathsf{D}u, \mathsf{D}v \rangle = \langle u, v \rangle_1$이 된다. (ii)가 나온다.

$k \in \Lambda$이면 $|k| \ge 1$이므로 (iii)의 앞부분이 나오고, 뒷부분은 $|k|^{2s} = |k|^{s-d}|k|^{s+d}$에 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]을 쓴 것이다. $|k| \le M$인 $k$는 유한 개이므로 $\mathcal{V}_M$은 유한차원이고, (i)에 의해 그 원소는 $\cos\langle k, x \rangle$, $\sin\langle k, x \rangle$에 $k$와 수직인 벡터를 곱한 것들의 유한합이 준다. $|k| > M$이면 $|k|^{2r} \le M^{-2(s-r)}|k|^{2s}$이므로 (iv)의 어림이 나온다.

(v) $\widehat{g}$가 모두 $0$이면 $\alpha_k$, $\beta_k$와 평균도 모두 $0$이다. 공간 $H$와 $V$ 항목의 (4)의 (iv)에 의해 $g \in \mathbf{H}^1_{\mathrm{per}}(Q)^n$이고 $\mathsf{D}g = 0$이다. 특히 $\operatorname{div} g = 0$이고 평균이 $0$이므로 같은 (4)의 (iii)에 의해 $g \in V_{\mathrm{per}}$이다. $\lVert \mathsf{D}g \rVert$은 $V_{\mathrm{per}}$의 노름이므로 $g = 0$이다.

**2의 증명.** (i) $u \ne 0$이라 하자. $|k|_\infty = m$인 $k \in \Lambda$의 개수를 $N_m$이라 하면 $n = 2$에서 $N_m = 8m$, $n = 3$에서 $N_m = 24m^2 + 2 \le 26m^2$이다. $|k| \ge |k|_\infty$이다.

$n = 3$일 때 $\theta = \lVert u \rVert_2/\lVert u \rVert_1 \ge 1$이고 $N$을 $\theta$ 이하인 가장 큰 정수라 하자. $|k|_\infty \le N$인 부분과 나머지에 코시–슈바르츠 부등식을 쓰면
$$
\begin{aligned}
&(2\pi)^{3/2}\mathsf{A}(u) \\
&\ \le \Bigl(\sum_{m \le N}\frac{26m^2}{m^2}\Bigr)^{1/2}\lVert u \rVert_1 \\
&\quad + \Bigl(\sum_{m > N}\frac{26m^2}{m^4}\Bigr)^{1/2}\lVert u \rVert_2
\end{aligned}
$$
이다. $m^{-2} \le \frac{1}{m - 1/2} - \frac{1}{m + 1/2}$이므로 $\sum_{m > N}m^{-2} \le \frac{1}{N + 1/2}$이고, $N \ge 1$에서 $N + \frac12 \ge \frac34(N + 1) \ge \frac34\theta$이다. 그러므로 오른쪽은
$$
\begin{aligned}
&\sqrt{26\theta}\,\lVert u \rVert_1 + \sqrt{\tfrac{104}{3\theta}}\,\lVert u \rVert_2 \\
&\ = \bigl(\sqrt{26} + \sqrt{104/3}\bigr)(\lVert u \rVert_1\lVert u \rVert_2)^{1/2}
\end{aligned}
$$
이하이다. $\sqrt{26} + \sqrt{104/3} < 11 < (2\pi)^{3/2}$이므로 (i)의 첫째가 나온다.

$n = 2$일 때 $\theta = (\lVert u \rVert_2/\lVert u \rVert)^{1/2} \ge 1$이고 $N$은 같은 뜻이라 하자. $\sum_{m \le N}8m = 4N(N + 1) \le 8\theta^2$이고, $m^{-3} \le \frac{1}{2(m-1)m} - \frac{1}{2m(m+1)}$이므로 $\sum_{m > N}8m \cdot m^{-4} \le \frac{4}{N(N+1)} \le \frac{8}{(N+1)^2} \le \frac{8}{\theta^2}$이다. 그래서
$$
\begin{aligned}
2\pi\,\mathsf{A}(u) &\le \sqrt8\,\theta\lVert u \rVert + \frac{\sqrt8}{\theta}\lVert u \rVert_2 \\
&= 2\sqrt8\,(\lVert u \rVert\lVert u \rVert_2)^{1/2}
\end{aligned}
$$
이고 $2\sqrt8 < 2\pi$이다. $\lVert u \rVert \le \lVert u \rVert_1$이므로 $n = 2$에서도 첫째 부등식이 성립한다.

(ii) $|k| \le M$인 부분합은 고르게 수렴하므로 합은 연속이고 주기적이다. $k$와 $-k$의 항이 서로 켤레이므로 값은 실수이다. 고르게 수렴하면 $\mathbf{L}^2(Q)^n$에서도 수렴하고, $\mathsf{T}_Mu \to u$이므로 $\widetilde{u}$는 $u$를 준다.

**3의 증명.** 먼저 $\sigma > n$이면 $\sum_{k \in \Lambda}|k|^{-\sigma} \le \sum_m26m^{n-1-\sigma} < \infty$이다. 모든 $\lVert u \rVert_s$가 유한하다고 하자. $|\widehat{u}(k)| \le (2\pi)^{-n/2}|k|^{-s}\lVert u \rVert_s$이므로 $\widetilde{u}$의 급수를 항마다 $r$번 편미분한 것은 절댓값이 $C|k|^{r-s}$ 이하이고, $s > r + n$으로 잡으면 그 합이 유한하다. [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]의 (5)에 의해 $\widetilde{u}$는 매끄럽고 미분은 항마다 한다. $\operatorname{div}$는 $i\,k \cdot \widehat{u}(k) = 0$의 합이고 $\operatorname{lap}$의 계수는 $-|k|^2\widehat{u}(k)$이다.

거꾸로 $u$가 매끄러운 주기 벡터장 $\widetilde{u}$가 주는 원소라 하자. 연속미분가능한 주기함수 $g$에서는 한 변수로 [[integration-by-parts|부분적분]]하고 경계의 값이 지워지므로 $\partial_jg$의 계수는 $ik_j\widehat{g}(k)$이다 $(*)$. 이것을 되풀이하면 $|k|^{2r}\widehat{u}(k)$는 $(-\operatorname{lap})^r\widetilde{u}$의 계수이고 그 제곱합은 유한하다. 그러므로 모든 자연수 $r$에서 $\lVert u \rVert_{2r} < \infty$이다.

**4의 증명.** 먼저 $a, b : \Lambda \to [0, \infty)$이고 $\sum a < \infty$, $\sum b^2 < \infty$일 때, $(a * b)(k) = \sum_{l + m = k}a(l)b(m)$으로 쓰면
$$
\begin{aligned}
&\sum_k(a * b)(k)^2 \\
&\ \le \sum_k\Bigl(\sum_la(l)\Bigr)\sum_{l + m = k}a(l)b(m)^2 \\
&\ \le \Bigl(\sum a\Bigr)^2\sum b^2 \qquad (**)
\end{aligned}
$$
이다. 코시–슈바르츠 부등식과 [[sum-of-nonnegative-terms-over-a-set|0 이상인 항의 합]]의 순서 바꾸기를 쓴 것이다. 또 $|\Pi_kb| \le |b|$이다. $\Pi_k$는 $k$ 방향의 성분을 빼는 것이기 때문이다.

(i) $|\widehat{u}(l) \cdot k| = |\widehat{u}(l) \cdot m| \le |\widehat{u}(l)||m|$이므로, $a(l) = |\widehat{u}(l)|$, $b(m) = |m||\widehat{v}(m)|$에 $(**)$를 쓰면 계수의 제곱합이 유한하고 적힌 어림이 나온다. 계수가 $k$와 수직이고 $-k$에서 켤레인 것은 식에서 보인다. 둘째 문장을 보자. $g(x) = e^{i\langle l, x \rangle}$를 곱하면 계수가 $l$만큼 밀린다. 그러므로 $\widetilde{u}$를 $|l| \le M$인 부분합으로 바꾼 곱 $\sum_j\widetilde{u}_j\partial_j\widetilde{v}$의 $k$번째 계수는 $|l| \le M$에서의 $\sum(\widehat{u}(l) \cdot im)\widehat{v}(m)$이다($\partial_j\widetilde{v}$의 계수는 $(*)$). $M \to \infty$일 때 부분합은 고르게 수렴하므로 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (1)에 의해 곱은 $\mathbf{L}^2(Q)^n$에서 수렴하고, 계수도 수렴한다. 르레 사영은 $k \in \Lambda$의 계수에 $\Pi_k$를 곱하고 평균을 지운다([[helmholtz-decomposition-on-rn|전체 공간과 주기 상자의 헬름홀츠 분해]]의 (4)의 (i)).

(ii) $\overline{\widehat{w}(k)} = \widehat{w}(-k)$는 $k$와 수직이므로 $\Pi_k$를 지워도 내적이 같다. 그래서 $q = -k$로 쓰면
$$
\begin{aligned}
&\langle \mathsf{B}(u, v), w \rangle = -(2\pi)^n \\
&\ \cdot \sum_{l + m + q = 0}i(\widehat{u}(l) \cdot q)\,\widehat{v}(m) \cdot \widehat{w}(q)
\end{aligned}
$$
이다. 절댓값의 합은 $(**)$에 의해 $\mathsf{A}(u)\lVert v \rVert_1\lVert w \rVert$ 이하이므로 순서를 바꾸어도 된다. $\widehat{u}(l) \cdot q = -\widehat{u}(l) \cdot m$이므로 $v$와 $w$를 바꾸면 부호만 바뀐다. 마지막 어림은 $|\widehat{u}(l) \cdot q| \le |\widehat{u}(l)||q|$로 누르고 $a = |\widehat{v}|$, $b = |\widehat{u}|$로 $(**)$를 쓴 것이다.

(iii) $s \ge 1$이면 $t^s$은 볼록하므로 $|k|^s \le (|l| + |m|)^s \le 2^{s-1}(|l|^s + |m|^s)$이다. 그러므로
$$
\begin{aligned}
&|k|^{s-1}|\mathsf{B}(u, v)^{\wedge}(k)| \\
&\ \le |k|^s\sum_{l + m = k}|\widehat{u}(l)||\widehat{v}(m)| \\
&\ \le 2^{s-1}\sum_{l + m = k}(|l|^s + |m|^s) \\
&\qquad\qquad \cdot |\widehat{u}(l)||\widehat{v}(m)|
\end{aligned}
$$
이고 두 합에 $(**)$를 쓴다. 뒷부분은 $|k|^{2s} = |k|^{s-1}|k|^{s+1}$로 나누어 코시–슈바르츠 부등식을 쓴 것이다.

(iv) $|\langle \mathsf{B}(u, u), u \rangle_1| \le \lVert \mathsf{B}(u, u) \rVert\lVert u \rVert_2 \le \mathsf{A}(u)\lVert u \rVert_1\lVert u \rVert_2$이고, (2)의 (i)을 넣으면 둘째가 나온다. (1)의 (iii)에 의해 $\lVert u \rVert_1 \le (\lVert u \rVert\lVert u \rVert_2)^{1/2}$이므로 $\lVert u \rVert_1^{3/2} = \lVert u \rVert_1^{1/2}\lVert u \rVert_1 \le \lVert u \rVert_1^{1/2}\lVert u \rVert^{1/2}\lVert u \rVert_2^{1/2}$이고 셋째가 나온다.

(v) $k \cdot \widehat{u}(k) = 0$이므로 $\widehat{u}(k) = i\psi(k)(k_2, -k_1)$인 $\psi(k) \in \mathbb{C}$가 있다. $[k, l] = k_1l_2 - k_2l_1$로 쓰면 $\widehat{u}(l) \cdot q = i\psi(l)[q, l]$이고 $\widehat{u}(m) \cdot \widehat{u}(q) = -\psi(m)\psi(q)\,m \cdot q$이다. (ii)의 식에 무게 $|q|^2$을 붙이면
$$
\begin{aligned}
&\langle \mathsf{B}(u, u), u \rangle_1 = -(2\pi)^2 \\
&\ \cdot \sum_{l + m + q = 0}\psi(l)\psi(m)\psi(q) \\
&\qquad \cdot [q, l]\,|q|^2\,(m \cdot q)
\end{aligned}
$$
이다. 절댓값의 합은 $\mathsf{A}(u)\lVert u \rVert_1\lVert u \rVert_2$의 상수배 이하이므로, 세 글자의 여섯 순서로 바꾸어 적은 합을 평균해도 된다. $l + m + q = 0$이므로 $[l, m] = [m, q] = [q, l]$이고, 이 수는 두 글자를 바꾸면 부호가 바뀐다. 또 $2m \cdot q = |l|^2 - |m|^2 - |q|^2$이다. $m$과 $q$를 바꾼 것을 함께 더하면 $[q, l]$의 계수는
$$
\begin{aligned}
&(|q|^2 - |m|^2)(m \cdot q) \\
&\ = \tfrac12|l|^2(|q|^2 - |m|^2) \\
&\quad - \tfrac12(|q|^4 - |m|^4)
\end{aligned}
$$
이고, $l$, $m$, $q$를 차례로 돌려 더하면 $0$이다. 따라서 합은 $0$이다.

**5의 증명.** 평균은 시각에 따르지 않으므로([[energy-balance-of-viscous-flow|점성 흐름의 에너지 등식]]의 (6)) 늘 $0$이다. $\widetilde{u}(\cdot, t)$는 두 번 연속미분가능하므로 $(*)$를 두 번 쓰면 계수는 $k$와 수직이고 $|k|^2\widehat{u}(k, t)$의 제곱합이 유한하다. 그러므로 공간 $H$와 $V$ 항목의 (4)의 (iv)에 의해 $u(t) \in \mathbf{H}^1_{\mathrm{per}}(Q)^n$이고, 연속미분가능한 함수의 약한 도함수는 보통의 도함수가 주므로 $\operatorname{div} u(t) = 0$이다. 같은 (4)의 (iii)에 의해 $u(t) \in V_{\mathrm{per}}$이고 $\lVert u(t) \rVert_2 < \infty$이다. $\partial_t\widetilde{u}$가 연속이므로 [[leibniz-integral-rule|라이프니츠 적분 규칙]]을 변수마다 쓰면 $\widehat{u}(k, t)$는 연속미분가능하고 미분은 $\partial_t\widetilde{u}$의 계수이다. 방정식의 양쪽의 $k$번째 계수에 $\Pi_k$를 곱하자. $\operatorname{grad} p$의 계수는 $k$와 나란하므로 사라지고, $\operatorname{lap}$의 계수는 $-|k|^2\widehat{u}(k, t)$이며, 대류항은 (4)의 (i)에 의해 적힌 것이 된다.

**6의 증명.** 에너지 등식 항목의 (6)에 의해 $\frac{d}{dt}\lVert u \rVert^2 = -2\nu\lVert \mathsf{D}u \rVert^2$이고, (1)의 (ii), (iii)에 의해 $\lVert \mathsf{D}u \rVert \ge \lVert u \rVert$이다. 그러므로 $e^{2\nu t}\lVert u(t) \rVert^2$의 미분계수는 $0$ 이하이고 이 함수는 단조감소이다. $\widetilde{u}(x, t) = e^{-\nu t}(\sin x_2, 0)$($n = 3$이면 셋째 성분도 $0$)과 $p = 0$은 주기해이고 이때 등호가 성립하므로 지수를 더 크게 할 수 없다.
:::

## 예시와 반례

:::example[물결 하나로 된 흐름]
$\widetilde{u}(x) = (\sin x_2, 0)$이면 $k = (0, 1)$과 $(0, -1)$의 계수만 $0$이 아니고 $\widehat{u}(0, 1) = (-\frac{i}{2}, 0)$입니다. $\mathsf{A}(u) = 1$이고 이것은 $|\widetilde{u}|$의 최댓값과 같습니다. 모든 $s$에서 $\lVert u \rVert_s^2 = (2\pi)^2 \cdot \frac12 = 2\pi^2$입니다.
:::

:::example[앞의 감소율과 견주기]
[[energy-balance-of-viscous-flow|점성 흐름의 에너지 등식]]의 (6)은 평균이 $0$인 주기해의 크기가 $e^{-\nu t/4}$보다 빨리 준다는 것을 상자의 일반 부등식으로 보였습니다. (6)은 지수를 네 배로 키워 $e^{-\nu t}$로 고치고, 그보다 더 고칠 수는 없다는 것도 보입니다. 주기함수에서는 평균이 $0$이면 적어도 한 바퀴를 다 도는 물결만 남기 때문입니다.
:::

:::example[평면의 등식을 눈으로 보기]
$n = 2$이고 $\omega = \partial_1\widetilde{u}_2 - \partial_2\widetilde{u}_1$이면 $\lVert u \rVert_1^2 = \int_Q\omega^2$입니다. (4)의 (v)는 매끄러운 $\widetilde{u}$에서 $\int_Q(\widetilde{u} \cdot \nabla\omega)\,\omega = 0$이라는 말과 같습니다. 실려 다니기만 하는 양의 제곱의 적분은 변하지 않습니다.
:::

:::counterexample[평균을 빼지 않으면]
$\widetilde{u} = (1, 0)$인 상수 흐름은 주기해이고 에너지가 전혀 줄지 않습니다. 이 벡터장은 $H_{\mathrm{per}}$의 원소가 아니고, (5)와 (6)의 평균이 $0$이라는 가정을 만족하지 않습니다. 일정한 속도로 움직이는 좌표로 옮겨 평균을 $0$으로 만든 뒤에 (6)을 써야 합니다.
:::

:::counterexample[3차원에서는 평면의 등식이 깨진다]
$n = 3$에서 진동수 $(1, 0, 0)$, $(0, 1, 0)$, $(1, 1, 0)$의 세 물결을
$$
\begin{aligned}
\widetilde{u}(x) &= (0, 0, \cos x_1) + (\cos x_2, 0, 0) \\
&\quad + (0, 0, \sin(x_1 + x_2))
\end{aligned}
$$
로 더해 봅시다. $(\widetilde{u} \cdot \nabla)\widetilde{u} = \cos x_2\,\partial_1\widetilde{u}$이고 셋째 성분은 $\cos x_2(-\sin x_1 + \cos(x_1 + x_2))$입니다. 이것과 $-\operatorname{lap}\widetilde{u}$의 셋째 성분 $\cos x_1 + 2\sin(x_1 + x_2)$의 곱을 $Q$에서 적분하면 $-2\pi^3$입니다. 곧 $\langle \mathsf{B}(u, u), u \rangle_1 = -2\pi^3 \ne 0$입니다. $\widetilde{u}$의 부호를 바꾸면 양수가 됩니다.
:::

## 확인 질문

:::check[$n = 3$이고 $\lVert u \rVert_1$만 유한하다는 것을 안다. (2)의 (i)에서 $\mathsf{A}(u)$를 누를 수 있는가?]
이 부등식으로는 누를 수 없습니다. 오른쪽에 $\lVert u \rVert_2$가 있기 때문입니다. 실제로 누르는 수가 없습니다. 예를 들어 $|\widehat{u}(k)|$를 $|k|^{-3}$쯤으로 잡고 $|k| \le M$에서 자르면, $\lVert u \rVert_1$은 $M$과 관계없이 눌리지만 $\mathsf{A}(u)$는 $\log M$쯤으로 커집니다.
:::

:::check[(4)의 (ii)에서 $v = u$로 두면 $\langle \mathsf{B}(u, u), u \rangle = 0$이다. 이것이 에너지 등식에서 하는 일은 무엇인가?]
$\frac{d}{dt}\lVert u \rVert^2 = 2\langle \partial_tu, u \rangle$에 계수의 방정식을 넣으면 대류항의 몫이 $-2\langle \mathsf{B}(u, u), u \rangle = 0$이 됩니다. 그래서 점성의 항 $-2\nu\lVert u \rVert_1^2$만 남습니다. 대류항은 에너지를 진동수 사이에서 옮길 뿐입니다.
:::
