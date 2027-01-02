---
title: 푸리에 변환으로 적는 소볼레프 공간 𝐇^s(ℝⁿ)
title_en: The Sobolev Spaces 𝐇^s(ℝⁿ) by the Fourier Transform
aliases: [실수 차수의 소볼레프 공간, 소볼레프 매장과 곱 부등식, 아그몬 부등식, fractional Sobolev spaces, Sobolev embedding, Agmon inequality]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "42B10"]
level: grad
summary: "0 이상인 실수 s 마다 푸리에 변환에 (1+4π²‖ξ‖²)^{s/2} 을 곱해도 𝐋² 에 남는 원소로 공간 𝐇^s(ℝⁿ;ℂ) 를 정한다. s 가 정수이면 약한 도함수로 정한 공간과 같고, s 가 n/2 보다 크면 원소가 연속함수이며 곱에 대하여 닫혀 있다."
requires: [complex-exponential-function, norm-in-inner-product-space, real-power, weighted-am-gm-inequality, derivative-and-monotonicity, k-times-continuously-differentiable, hilbert-space, extension-from-a-dense-subspace, integral-on-an-open-set, volume-of-the-n-ball, polar-coordinates-in-rn, smooth-bump-functions, complex-valued-integrals-over-open-sets, square-integrable-functions-on-an-open-set, higher-sobolev-spaces-and-continuity, unbounded-function-of-finite-energy, partial-differential-equation, complex-l2-and-sobolev-spaces, multiplication-by-unbounded-functions-in-l2, rapidly-decreasing-functions-on-rn, fourier-transform-on-rn, fourier-transform-and-derivatives-on-rn, convolution-on-rn, fourier-inversion-on-rn, fourier-transform-on-l2-of-rn]
proof: full
sources:
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "7절, 식 (7.4) (p.60), 식 (7.12)–(7.14) (pp.62–63)"
    checked: original
    note: "출처는 −Δ 의 정의역을 (1+k²)φ̂ 가 제곱적분가능한 φ 전체로 적고, 3차원에서 코시–슈바르츠 부등식과 플랑셰렐 공식으로 φ̂ 의 적분을 눌러 φ 의 최댓값을 −Δφ 와 φ 의 노름으로 누른다. 이 항목의 (4)는 같은 계산을 실수 차수 s 와 차원 n 에서 한 것이다. 증명은 이 사이트에서 썼다."
  - ref: laugesen-spectral-theory-pde
    loc: "Domains and inverses of (unbounded) operators 절 (p.102)"
    checked: original
    note: "출처는 −Δ + 1 이 H² 에서 L² 로 가는 전단사라는 것을 푸리에 변환에 (1+4π²|ξ|²)^{−1} 을 곱해 설명하고 확인을 독자에게 남긴다. 변환의 약속이 이 사이트와 같다. 이 항목의 (2)의 (iii)에 해당하고, 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "The W^{k,p} spaces 절, Theorem sob_wk2_wk2 와 그 증명, sobolev.tex:153–285, Definition sob_2nd_wk2, sobolev.tex:290–300; Imbedding 절, Theorem sob_TheSobLemma 와 그 증명, sobolev.tex:3081–3159"
    checked: original
    note: "출처는 정수 차수에서 약한 도함수로 정한 노름과 (1+‖y‖²)^k 를 곱해 적분한 변환의 노름이 동치라는 것을 증명하고, 그 식으로 실수 차수의 공간을 정한다. 각각 (2)의 (i), (ii)와 이 항목의 정의에 해당한다. 변환의 지수에 2π 가 없어 여기의 1+4π²‖ξ‖² 이 출처에서는 1+‖y‖² 이다. Sobolev's Lemma 는 s > k + n/2 일 때의 매장이고 (4)의 (i), (iii)에 해당하며, 코시–슈바르츠 부등식으로 변환의 적분을 누르는 것이 같다."
  - ref: schoeffel-fluid-mechanics
    loc: "Further Sobolev's theorems (p.96)"
    checked: original
    note: "차수가 양수인 공간 사이의 보간 부등식을 증명 없이 적는다. (3)의 첫 식에 해당한다."
  - ref: moretti-foundations-of-quantum-mechanics
    loc: "1.5절, 식 (17)과 그 뒤의 문장 (p.14); 2.1절, 식 (31), (32) (p.27)"
    checked: original
    note: "ℝ 의 운동량 작용소의 정의역이 약한 도함수가 제곱적분가능한 함수 전체, 곧 H¹(ℝ) 라고 적고, 뒤에서 변환 쪽의 좌표 곱셈으로 다시 적는다. n = k = 1 인 (2)의 (i)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\lVert \xi \rVert$는 표준내적의 [[norm-in-inner-product-space|노름]], 양수의 실수 거듭제곱은 [[real-power]], 복소 지수함수 $\exp$는 [[complex-exponential-function]]의 것이고 $n$은 자연수이다. $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$, $\mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$, $J = J_{\mathbb{R}^n}$, $\mathsf{D}_ju$와 유계 함수를 곱하는 $\mathsf{M}_g$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]], 유계가 아닌 함수의 곱 $gu$는 [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]], $\mathbf{F}$와 $m(\mathsf{D})$는 [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 것이다. $\mathcal{S}(\mathbb{R}^n)$과 $\xi_\alpha$, $|\alpha|$는 [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]], $\mathsf{D}_\alpha$는 [[higher-sobolev-spaces-and-continuity|더 높은 차수의 소볼레프 공간과 연속성]]의 것을 실수부와 허수부에 쓴 것이다. $\kappa_n$은 반지름이 $1$인 [[volume-of-the-n-ball|공의 부피]]이다.

**공간 $\mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$.** $\xi \in \mathbb{R}^n$에서
$$
\varpi(\xi) = (1 + 4\pi^2\lVert \xi \rVert^2)^{1/2}
$$
로 둔다. 실수 $s \ge 0$에 대하여 $\varpi^s\mathbf{F}u$가 $\mathbf{L}^2$에 있는 $u \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ 전체의 집합을 $\mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$로 쓰고
$$
\begin{gathered}
\langle u, v \rangle_s = \langle \varpi^s\mathbf{F}u, \varpi^s\mathbf{F}v \rangle, \\
\lVert u \rVert_s = \lVert \varpi^s\mathbf{F}u \rVert
\end{gathered}
$$
로 둔다. 음수 $s$에는 정하지 않는다. $\mathbf{H}^s$는 $\mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$를 줄인 것이다.

다음이 성립한다. $s \ge 0$이다.

1. (**기본 성질**) $\mathbf{H}^s$는 $\langle \cdot, \cdot \rangle_s$로 [[hilbert-space|힐베르트 공간]]이고, $\mathbf{H}^0 = \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$이며 $\lVert u \rVert_0 = \lVert u \rVert$이다. $s \le t$이면 $\mathbf{H}^t \subseteq \mathbf{H}^s$이고 $\lVert u \rVert_s \le \lVert u \rVert_t$이다. $\{J\varphi : \varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})\}$는 $\mathbf{H}^s$에서 조밀하다. $u \in \mathbf{H}^s$이면 $\overline{u} \in \mathbf{H}^s$이고 $\lVert \overline{u} \rVert_s = \lVert u \rVert_s$이다.
2. (**정수 차수**) $k$가 $0$ 이상인 정수라 하자.
   - (i) $u \in \mathbf{H}^k$인 것은 정확히 길이가 $k$ 이하인 모든 번호 열 $\alpha$에서 $\mathsf{D}_\alpha u$가 있을 때이다. 곧 $\mathbf{H}^k$는 약한 도함수로 정한 $\mathbf{H}^k(\mathbb{R}^n)$의 복소화와 같은 집합이고, 노름만 (ii)처럼 다르다. 이때 $\mathbf{F}(\mathsf{D}_\alpha u) = (2\pi i)^{|\alpha|}\xi_\alpha\mathbf{F}u$이다.
   - (ii) $\lVert u \rVert_{\mathbf{H}^k}^2 = \sum_{|\alpha| \le k} \lVert \mathsf{D}_\alpha u \rVert^2$으로 쓰면
     $$
     \begin{gathered}
     \begin{aligned}
     &\lVert u \rVert_{\mathbf{H}^k}^2 \\
     &\quad = \sum_{r=0}^{k} \lVert (2\pi\lVert \xi \rVert)^r\mathbf{F}u \rVert^2,
     \end{aligned} \\
     \begin{aligned}
     \lVert u \rVert_{\mathbf{H}^k}^2 &\le \lVert u \rVert_k^2 \\
     &\le \binom{k}{\lfloor k/2 \rfloor}\lVert u \rVert_{\mathbf{H}^k}^2
     \end{aligned}
     \end{gathered}
     $$
     이다. $k = 1$이면 $\lVert u \rVert_1^2 = \lVert u \rVert^2 + \lVert \mathsf{D}u \rVert^2$이다.
   - (iii) $u \in \mathbf{H}^2$인 것은 정확히 모든 $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$에서 $\langle u, J\operatorname{lap}\varphi \rangle = \langle f, J\varphi \rangle$인 $f \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$가 있을 때이다. 그때 $f = \sum_{j=1}^{n} \mathsf{D}_j\mathsf{D}_ju$이고, 이 $f$를 $\operatorname{lap}u$로 쓰면 $\mathbf{F}(\operatorname{lap}u) = -4\pi^2\lVert \xi \rVert^2\mathbf{F}u$이며 $\lVert u \rVert_2 = \lVert u - \operatorname{lap}u \rVert$이다.
3. (**보간**) $0 \le r \le s \le t$, $0 \le \theta \le 1$이고 $s = (1 - \theta)r + \theta t$라 하자. $u \in \mathbf{H}^t$이면
   $$
   \begin{gathered}
   \lVert u \rVert_s \le \lVert u \rVert_r^{1-\theta}\,\lVert u \rVert_t^\theta, \\
   \begin{aligned}
   &\lVert\,\lVert \xi \rVert^s\mathbf{F}u\,\rVert \\
   &\quad \le \lVert\,\lVert \xi \rVert^r\mathbf{F}u\,\rVert^{1-\theta}\,\lVert\,\lVert \xi \rVert^t\mathbf{F}u\,\rVert^\theta
   \end{aligned}
   \end{gathered}
   $$
   이다($0^0 = 1$로 둔다). $r < s < t$이면 모든 $\varepsilon > 0$에서 $\lVert u \rVert_s \le \varepsilon\lVert u \rVert_t + \varepsilon^{-\theta/(1-\theta)}\lVert u \rVert_r$이다.
4. (**소볼레프 매장**) $\int_{\mathbb{R}^n} \varpi^{-2s}$은 정확히 $s > n/2$일 때 유한하다. $s > n/2$라 하고 $c_{n,s} = \bigl(\int_{\mathbb{R}^n} \varpi^{-2s}\bigr)^{1/2}$으로 둔다. 예를 들어 $c_{1,1}^2 = \frac{1}{2}$, $c_{3,2}^2 = \frac{1}{8\pi}$이다.
   - (i) $u \in \mathbf{H}^s$이면 $u = Jf$인 연속함수 $f : \mathbb{R}^n \to \mathbb{C}$가 정확히 하나 있다. 이 $f$를 **$u$의 함수**라 한다. 모든 $x$에서 $|f(x)| \le c_{n,s}\lVert u \rVert_s$이고
     $$
     \begin{gathered}
     f(x) = \langle \varpi^s\mathbf{F}u, Jk_x \rangle, \\
     \begin{aligned}
     k_x(\xi) &= \varpi(\xi)^{-s} \\
     &\quad \cdot \exp(-2\pi i\langle x, \xi \rangle)
     \end{aligned}
     \end{gathered}
     $$
     이다.
   - (ii) $f$는 고르게 연속이고, $\lVert x \rVert$가 커질 때 $f(x)$는 $0$으로 간다.
   - (iii) $k$가 $0$ 이상인 정수이고 $s > k + n/2$이면 $f$는 $k$번 연속미분가능하고, 길이가 $k$ 이하인 모든 $\alpha$에서 $\partial_\alpha f$는 $\mathsf{D}_\alpha u \in \mathbf{H}^{s-|\alpha|}$의 함수이다.
   - (iv) $\mathbf{F}u = Jw$이고 $w$가 절대적분가능하면 $f(x) = \int_{\mathbb{R}^n} w(\xi)\exp(2\pi i\langle x, \xi \rangle)\,d\xi$이다.
5. (**아그몬 부등식**) $0 \le s_0 < n/2 < s_1$이고 $\theta = \dfrac{n/2 - s_0}{s_1 - s_0}$이라 하자. $u \in \mathbf{H}^{s_1}$의 함수 $f$는 모든 $x$에서
   $$
   \begin{aligned}
   |f(x)| &\le C\,\lVert (2\pi\lVert \xi \rVert)^{s_0}\mathbf{F}u \rVert^{1-\theta} \\
   &\qquad \cdot \lVert (2\pi\lVert \xi \rVert)^{s_1}\mathbf{F}u \rVert^\theta \\
   &\le C\,\lVert u \rVert_{s_0}^{1-\theta}\,\lVert u \rVert_{s_1}^\theta
   \end{aligned}
   $$
   를 만족한다. 여기서
   $$
   \begin{aligned}
   C &= \frac{(n\kappa_n)^{1/2}}{(2\pi)^{n/2}} \\
   &\quad \cdot \Bigl(\frac{1}{\sqrt{n - 2s_0}} + \frac{1}{\sqrt{2s_1 - n}}\Bigr)
   \end{aligned}
   $$
   이다. 특히 다음이 성립한다.
   - (i) $n = 1$, $u \in \mathbf{H}^1$: $|f| \le \frac{2}{\sqrt{\pi}}\lVert u \rVert^{1/2}\lVert \mathsf{D}u \rVert^{1/2}$.
   - (ii) $n = 2$, $u \in \mathbf{H}^2$: $|f| \le \frac{1}{\sqrt{\pi}}\lVert u \rVert^{1/2}\lVert \operatorname{lap}u \rVert^{1/2}$.
   - (iii) $n = 3$, $u \in \mathbf{H}^2$: $|f| \le \frac{\sqrt{2}}{\pi}\lVert \mathsf{D}u \rVert^{1/2}\lVert \operatorname{lap}u \rVert^{1/2}$.
6. (**곱**) $s > n/2$이고 $u, v \in \mathbf{H}^s$의 함수가 $f$, $g$라 하자.
   - (i) $J(fg) \in \mathbf{H}^s$이고 $\lVert J(fg) \rVert_s \le C_s\lVert u \rVert_s\lVert v \rVert_s$이다. 여기서 $M_s = \max(1, 2^{s-1})$, $C_s = 2M_sc_{n,s}$이다.
   - (ii) $|\varphi| \le 1$인 $\varphi \in C_c(\mathbb{R}^n; \mathbb{C})$ 전체에 걸친 $|\langle \mathbf{F}u, J\varphi \rangle|$의 상한을 $A(u)$로 쓰면 $|f| \le A(u) \le c_{n,s}\lVert u \rVert_s$이고
     $$
     \begin{aligned}
     &\lVert J(fg) \rVert_s \\
     &\quad \le M_sA(u)\lVert v \rVert_s \\
     &\qquad + M_sA(v)\lVert u \rVert_s
     \end{aligned}
     $$
     이다. $\mathbf{F}u = Jw$인 연속함수 $w$가 있으면 $A(u) = \int_{\mathbb{R}^n} |w|$이다.
   - (iii) $P(z, \overline{z})$가 복소수 계수의 두 변수 다항식에 $z$, $\overline{z}$를 넣은 것이고 상수항이 $0$이면 $J(P(f, \overline{f})) \in \mathbf{H}^s$이다. 또 모든 $L > 0$에 대하여 실수 $C'$이 있어, $\lVert u \rVert_s \le L$, $\lVert v \rVert_s \le L$이면
     $$
     \begin{aligned}
     &\lVert J(P(f, \overline{f})) - J(P(g, \overline{g})) \rVert_s \\
     &\quad \le C'\lVert u - v \rVert_s
     \end{aligned}
     $$
     이다.
   - (iv) $0 \le r \le s$이고 $z \in \mathbf{H}^r$이면 $\mathsf{M}_fz \in \mathbf{H}^r$이고 $\lVert \mathsf{M}_fz \rVert_r \le 2^{r+1}c_{n,s}\lVert u \rVert_s\lVert z \rVert_r$이다.
7. (**푸리에 곱셈 작용소**) $r \ge 0$이고 $m : \mathbb{R}^n \to \mathbb{C}$가 상자마다 적분가능하며 실수 $\beta$가 $|m| \le \beta\varpi^r$을 만족한다고 하자. $u \in \mathbf{H}^{s+r}$이면 $m(\mathsf{D})u \in \mathbf{H}^s$이고 $\lVert m(\mathsf{D})u \rVert_s \le \beta\lVert u \rVert_{s+r}$이다. $m_1, m_2, \dots$가 모두 같은 $\beta$와 $r$로 이 조건을 만족하고 콤팩트 집합마다 $m$으로 고르게 수렴하면, $u \in \mathbf{H}^{s+r}$에서 $m_l(\mathsf{D})u$는 $\mathbf{H}^s$에서 $m(\mathsf{D})u$로 수렴한다. 이 함수들이 $\mathbb{R}^n$에서 뺄 수 있는 집합 $N$ 밖에서만 정해진 경우에도, $\mathbb{R}^n$을 $\mathbb{R}^n - N$으로 바꾸어 읽으면 같다.
:::

:::english
$\lVert \xi \rVert$ is the norm of the standard inner product, real powers of positive numbers and the complex exponential function $\exp$ are those of their entries, and $n$ is a natural number. $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$, $\mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$, $J = J_{\mathbb{R}^n}$, $\mathsf{D}_ju$ and multiplication $\mathsf{M}_g$ by a bounded function are those of the entry on complex-valued $\mathbf{L}^2$ and Sobolev spaces; the product $gu$ with an unbounded function is that of the entry on multiplying elements of $\mathbf{L}^2$ by unbounded functions; $\mathbf{F}$ and $m(\mathsf{D})$ are those of the entry on the Fourier transform on $\mathbf{L}^2(\mathbb{R}^n)$. $\mathcal{S}(\mathbb{R}^n)$, $\xi_\alpha$ and $|\alpha|$ are those of the entry on rapidly decreasing functions, and $\mathsf{D}_\alpha$ is that of the entry on higher Sobolev spaces and continuity, applied to real and imaginary parts. $\kappa_n$ is the volume of the ball of radius $1$.

**The space $\mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$.** For $\xi \in \mathbb{R}^n$ put
$$
\varpi(\xi) = (1 + 4\pi^2\lVert \xi \rVert^2)^{1/2}.
$$
For real $s \ge 0$ the set of all $u \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ for which $\varpi^s\mathbf{F}u$ is in $\mathbf{L}^2$ is written $\mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$, and
$$
\begin{gathered}
\langle u, v \rangle_s = \langle \varpi^s\mathbf{F}u, \varpi^s\mathbf{F}v \rangle, \\
\lVert u \rVert_s = \lVert \varpi^s\mathbf{F}u \rVert.
\end{gathered}
$$
Nothing is defined for negative $s$. $\mathbf{H}^s$ is short for $\mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$.

The following hold. Here $s \ge 0$.

1. (**Basic properties**) $\mathbf{H}^s$ is a Hilbert space with $\langle \cdot, \cdot \rangle_s$, $\mathbf{H}^0 = \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ and $\lVert u \rVert_0 = \lVert u \rVert$. If $s \le t$, then $\mathbf{H}^t \subseteq \mathbf{H}^s$ and $\lVert u \rVert_s \le \lVert u \rVert_t$. $\{J\varphi : \varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})\}$ is dense in $\mathbf{H}^s$. If $u \in \mathbf{H}^s$, then $\overline{u} \in \mathbf{H}^s$ and $\lVert \overline{u} \rVert_s = \lVert u \rVert_s$.
2. (**Integer order**) Let $k$ be a nonnegative integer.
   - (i) $u \in \mathbf{H}^k$ exactly when $\mathsf{D}_\alpha u$ exists for every index sequence $\alpha$ of length at most $k$. That is, $\mathbf{H}^k$ is the same set as the complexification of the space $\mathbf{H}^k(\mathbb{R}^n)$ defined by weak derivatives; only the norms differ, as in (ii). In that case $\mathbf{F}(\mathsf{D}_\alpha u) = (2\pi i)^{|\alpha|}\xi_\alpha\mathbf{F}u$.
   - (ii) With $\lVert u \rVert_{\mathbf{H}^k}^2 = \sum_{|\alpha| \le k} \lVert \mathsf{D}_\alpha u \rVert^2$,
     $$
     \begin{gathered}
     \begin{aligned}
     &\lVert u \rVert_{\mathbf{H}^k}^2 \\
     &\quad = \sum_{r=0}^{k} \lVert (2\pi\lVert \xi \rVert)^r\mathbf{F}u \rVert^2,
     \end{aligned} \\
     \begin{aligned}
     \lVert u \rVert_{\mathbf{H}^k}^2 &\le \lVert u \rVert_k^2 \\
     &\le \binom{k}{\lfloor k/2 \rfloor}\lVert u \rVert_{\mathbf{H}^k}^2.
     \end{aligned}
     \end{gathered}
     $$
     For $k = 1$, $\lVert u \rVert_1^2 = \lVert u \rVert^2 + \lVert \mathsf{D}u \rVert^2$.
   - (iii) $u \in \mathbf{H}^2$ exactly when there is $f \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ with $\langle u, J\operatorname{lap}\varphi \rangle = \langle f, J\varphi \rangle$ for all $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$. In that case $f = \sum_{j=1}^{n} \mathsf{D}_j\mathsf{D}_ju$, and, writing $\operatorname{lap}u$ for this $f$, $\mathbf{F}(\operatorname{lap}u) = -4\pi^2\lVert \xi \rVert^2\mathbf{F}u$ and $\lVert u \rVert_2 = \lVert u - \operatorname{lap}u \rVert$.
3. (**Interpolation**) Let $0 \le r \le s \le t$, $0 \le \theta \le 1$ and $s = (1 - \theta)r + \theta t$. If $u \in \mathbf{H}^t$, then
   $$
   \begin{gathered}
   \lVert u \rVert_s \le \lVert u \rVert_r^{1-\theta}\,\lVert u \rVert_t^\theta, \\
   \begin{aligned}
   &\lVert\,\lVert \xi \rVert^s\mathbf{F}u\,\rVert \\
   &\quad \le \lVert\,\lVert \xi \rVert^r\mathbf{F}u\,\rVert^{1-\theta}\,\lVert\,\lVert \xi \rVert^t\mathbf{F}u\,\rVert^\theta
   \end{aligned}
   \end{gathered}
   $$
   (with $0^0 = 1$). If $r < s < t$, then $\lVert u \rVert_s \le \varepsilon\lVert u \rVert_t + \varepsilon^{-\theta/(1-\theta)}\lVert u \rVert_r$ for every $\varepsilon > 0$.
4. (**Sobolev embedding**) $\int_{\mathbb{R}^n} \varpi^{-2s}$ is finite exactly when $s > n/2$. Let $s > n/2$ and $c_{n,s} = \bigl(\int_{\mathbb{R}^n} \varpi^{-2s}\bigr)^{1/2}$. For example, $c_{1,1}^2 = \frac{1}{2}$ and $c_{3,2}^2 = \frac{1}{8\pi}$.
   - (i) If $u \in \mathbf{H}^s$, there is exactly one continuous $f : \mathbb{R}^n \to \mathbb{C}$ with $u = Jf$. This $f$ is called **the function of $u$**. For every $x$ we have $|f(x)| \le c_{n,s}\lVert u \rVert_s$ and
     $$
     \begin{gathered}
     f(x) = \langle \varpi^s\mathbf{F}u, Jk_x \rangle, \\
     \begin{aligned}
     k_x(\xi) &= \varpi(\xi)^{-s} \\
     &\quad \cdot \exp(-2\pi i\langle x, \xi \rangle).
     \end{aligned}
     \end{gathered}
     $$
   - (ii) $f$ is uniformly continuous, and $f(x)$ tends to $0$ as $\lVert x \rVert$ grows.
   - (iii) If $k$ is a nonnegative integer and $s > k + n/2$, then $f$ is $k$ times continuously differentiable, and for every $\alpha$ of length at most $k$, $\partial_\alpha f$ is the function of $\mathsf{D}_\alpha u \in \mathbf{H}^{s-|\alpha|}$.
   - (iv) If $\mathbf{F}u = Jw$ and $w$ is absolutely integrable, then $f(x) = \int_{\mathbb{R}^n} w(\xi)\exp(2\pi i\langle x, \xi \rangle)\,d\xi$.
5. (**Agmon inequality**) Let $0 \le s_0 < n/2 < s_1$ and $\theta = \dfrac{n/2 - s_0}{s_1 - s_0}$. The function $f$ of $u \in \mathbf{H}^{s_1}$ satisfies, for every $x$,
   $$
   \begin{aligned}
   |f(x)| &\le C\,\lVert (2\pi\lVert \xi \rVert)^{s_0}\mathbf{F}u \rVert^{1-\theta} \\
   &\qquad \cdot \lVert (2\pi\lVert \xi \rVert)^{s_1}\mathbf{F}u \rVert^\theta \\
   &\le C\,\lVert u \rVert_{s_0}^{1-\theta}\,\lVert u \rVert_{s_1}^\theta,
   \end{aligned}
   $$
   where
   $$
   \begin{aligned}
   C &= \frac{(n\kappa_n)^{1/2}}{(2\pi)^{n/2}} \\
   &\quad \cdot \Bigl(\frac{1}{\sqrt{n - 2s_0}} + \frac{1}{\sqrt{2s_1 - n}}\Bigr).
   \end{aligned}
   $$
   In particular:
   - (i) $n = 1$, $u \in \mathbf{H}^1$: $|f| \le \frac{2}{\sqrt{\pi}}\lVert u \rVert^{1/2}\lVert \mathsf{D}u \rVert^{1/2}$.
   - (ii) $n = 2$, $u \in \mathbf{H}^2$: $|f| \le \frac{1}{\sqrt{\pi}}\lVert u \rVert^{1/2}\lVert \operatorname{lap}u \rVert^{1/2}$.
   - (iii) $n = 3$, $u \in \mathbf{H}^2$: $|f| \le \frac{\sqrt{2}}{\pi}\lVert \mathsf{D}u \rVert^{1/2}\lVert \operatorname{lap}u \rVert^{1/2}$.
6. (**Products**) Let $s > n/2$ and let $f$, $g$ be the functions of $u, v \in \mathbf{H}^s$.
   - (i) $J(fg) \in \mathbf{H}^s$ and $\lVert J(fg) \rVert_s \le C_s\lVert u \rVert_s\lVert v \rVert_s$, where $M_s = \max(1, 2^{s-1})$ and $C_s = 2M_sc_{n,s}$.
   - (ii) Write $A(u)$ for the supremum of $|\langle \mathbf{F}u, J\varphi \rangle|$ over all $\varphi \in C_c(\mathbb{R}^n; \mathbb{C})$ with $|\varphi| \le 1$. Then $|f| \le A(u) \le c_{n,s}\lVert u \rVert_s$ and
     $$
     \begin{aligned}
     &\lVert J(fg) \rVert_s \\
     &\quad \le M_sA(u)\lVert v \rVert_s \\
     &\qquad + M_sA(v)\lVert u \rVert_s.
     \end{aligned}
     $$
     If there is a continuous function $w$ with $\mathbf{F}u = Jw$, then $A(u) = \int_{\mathbb{R}^n} |w|$.
   - (iii) If $P(z, \overline{z})$ is obtained by putting $z$, $\overline{z}$ into a polynomial in two variables with complex coefficients and zero constant term, then $J(P(f, \overline{f})) \in \mathbf{H}^s$. Moreover, for every $L > 0$ there is a real $C'$ such that, if $\lVert u \rVert_s \le L$ and $\lVert v \rVert_s \le L$, then
     $$
     \begin{aligned}
     &\lVert J(P(f, \overline{f})) - J(P(g, \overline{g})) \rVert_s \\
     &\quad \le C'\lVert u - v \rVert_s.
     \end{aligned}
     $$
   - (iv) If $0 \le r \le s$ and $z \in \mathbf{H}^r$, then $\mathsf{M}_fz \in \mathbf{H}^r$ and $\lVert \mathsf{M}_fz \rVert_r \le 2^{r+1}c_{n,s}\lVert u \rVert_s\lVert z \rVert_r$.
7. (**Fourier multipliers**) Let $r \ge 0$, let $m : \mathbb{R}^n \to \mathbb{C}$ be integrable on every box and let a real $\beta$ satisfy $|m| \le \beta\varpi^r$. If $u \in \mathbf{H}^{s+r}$, then $m(\mathsf{D})u \in \mathbf{H}^s$ and $\lVert m(\mathsf{D})u \rVert_s \le \beta\lVert u \rVert_{s+r}$. If $m_1, m_2, \dots$ all satisfy this condition with the same $\beta$ and $r$ and converge to $m$ uniformly on each compact set, then $m_l(\mathsf{D})u$ converges to $m(\mathsf{D})u$ in $\mathbf{H}^s$ for $u \in \mathbf{H}^{s+r}$. The same holds when these functions are defined only outside a removable set $N$ of $\mathbb{R}^n$, with $\mathbb{R}^n$ read as $\mathbb{R}^n - N$.
:::

## 직관

미분을 $k$번 하면 진동수가 $\xi$인 성분에 크기가 $(2\pi\lVert \xi \rVert)^k$인 수가 곱해집니다. 그러니 "$k$번 미분해도 $\mathbf{L}^2$에 남는다"는 말은 변환에 $\lVert \xi \rVert^k$을 곱해도 제곱의 적분이 유한할 만큼 변환이 먼 곳에서 작다는 말과 같습니다. 이렇게 읽으면 $k$가 정수일 필요가 없습니다. $\varpi(\xi)$는 $\lVert \xi \rVert$가 클 때 $2\pi\lVert \xi \rVert$와 비슷하고 $0$의 둘레에서도 $1$ 이상이어서, 나눌 때 말썽이 없습니다.

(4)는 코시–슈바르츠 부등식 하나입니다. $f(x)$는 모든 진동수의 성분을 더한 값이고, 그 합은 $\varpi^s\mathbf{F}u$와 $\varpi^{-s}$의 내적입니다. 둘째 것의 크기가 유한하려면 $\varpi^{-2s}$이 적분가능해야 하는데, 차원이 높을수록 먼 곳의 부피가 크므로 $s$가 $n/2$보다 커야 합니다.

(5)는 낮은 진동수와 높은 진동수를 다른 노름으로 누르고 경계를 가장 좋은 곳에 놓은 것입니다. 비선형 방정식에서 해의 최댓값을 에너지로 누를 때 이런 부등식을 씁니다.

(6)에서 곱의 변환은 합성곱입니다. 진동수 $a$와 $b$가 만나 $a + b$를 만들 때 $\varpi(a + b) \le \varpi(a) + \varpi(b)$이므로, 무게 $\varpi^s$을 둘 가운데 하나에 넘길 수 있습니다. 무게를 받지 않은 쪽은 변환의 절댓값의 적분으로 재고, $s > n/2$이면 (4)의 계산이 이것을 누릅니다.

## 증명

:::idea
정의를 변환 쪽에서 읽어 모든 주장을 $\varpi^s\mathbf{F}u$에 관한 말로 바꾼다. (1)–(3)과 (7)은 유계가 아닌 함수를 곱하는 규칙이고, (4)와 (5)는 코시–슈바르츠 부등식이다. (6)은 급감소함수에서 점마다의 부등식과 합성곱의 어림으로 증명하고 한 변수씩 늘인다.
:::

:::hint
(4)의 (iii)에서는 급감소함수의 열로 어림하지 않아도 된다. (i)의 식으로 적은 $f$의 차분 몫을 $\varpi^{-s}$이 붙은 함수들의 노름으로 바로 누르라.
:::

:::hint
(6)의 (iv)에서 $\xi = a + b$일 때 $\varpi(a) \le \varpi(b)$인 경우와 아닌 경우를 나누어 $\varpi(\xi)^r$을 누르라.
:::

:::proof
복소수값 𝐋² 과 소볼레프 공간의 번호를 "복소 (5)", 유계가 아닌 함수를 𝐋² 에서 곱하기의 번호를 "곱 (2)", 𝐋²(ℝⁿ) 의 푸리에 변환의 번호를 "변환 (3)"처럼 적는다. $\varpi^s$은 연속이고 $1$ 이상이며 $\varpi(-\xi) = \varpi(\xi)$이다.

**(1): 조밀성 말고.** $u$를 $\varpi^s\mathbf{F}u$로 보내는 사상은 $\mathbf{H}^s$에서 $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$로 가는 선형사상이고 정의에 의해 노름을 보존한다. $\mathbf{F}$가 전단사이고 $\varpi^{-s} \le 1$이므로 곱 (7)에 의해 이것은 전사이다. 힐베르트 공간의 (8)에 의해 $\mathbf{H}^s$는 힐베르트 공간이다. $s = 0$이면 $\lVert u \rVert_0 = \lVert \mathbf{F}u \rVert = \lVert u \rVert$이다. $s \le t$이면 $\varpi^s \le \varpi^t$이므로 곱 (2)의 (iii)을 쓴다. $\mathbf{F}\overline{u} = R\,\overline{\mathbf{F}u}$이므로(변환 (1)) 곱 (2)의 (vii), (ix)에 의해 $\varpi^s\mathbf{F}\overline{u} = R\,\overline{\varpi^s\mathbf{F}u}$이고 노름이 같다.

**(2)의 (i).** $k$에 대한 귀납법을 쓴다. $k = 0$이면 자명하다. $k$에서 참이라 하자. 길이가 $k + 1$ 이하인 모든 $\alpha$에서 $\mathsf{D}_\alpha u$가 있다는 것은 모든 $j$에서 $\mathsf{D}_ju$가 있고 $\mathsf{D}_ju \in \mathbf{H}^k$라는 것이다. 변환 (3)의 (i)과 곱 (2)의 (v)에 의해 이것은 모든 $j$에서 $\xi_j\mathbf{F}u$와 $(\varpi^k\xi_j)\mathbf{F}u$가 $\mathbf{L}^2$에 있다는 것과 같다.

$u \in \mathbf{H}^{k+1}$이면 $|\xi_j| \le \varpi^k|\xi_j| \le \varpi^{k+1}$이므로 곱 (2)의 (iii)에 의해 둘 다 있다. 거꾸로 둘이 모든 $j$에서 있으면 $G = 2\pi\varpi^k\lVert \xi \rVert$을 곱한 $G\mathbf{F}u$가 곱 (2)의 (iv)에 의해 있다. $2\pi\lVert \xi \rVert \le 1$이면 $\varpi^{k+1} \le 2^{k+1}$이고, 아니면 $\varpi \le 4\pi\lVert \xi \rVert$이므로 $\varpi^{k+1} \le 2G$이다. 따라서 $\varpi^{k+1} \le 2^{k+1}(1 + G)$이고 $u \in \mathbf{H}^{k+1}$이다. 변환의 식은 변환 (3)의 (i)을 되풀이해 쓴 것이다.

**(2)의 (ii).** 길이가 $r$인 모든 번호 열에 걸친 $\xi_\alpha^2$의 합은 $(\xi_1^2 + \cdots + \xi_n^2)^r = \lVert \xi \rVert^{2r}$이다. 곱 (2)의 (iv)에 의해 $\sum_{|\alpha| = r} \lVert \mathsf{D}_\alpha u \rVert^2 = \lVert (2\pi\lVert \xi \rVert)^r\mathbf{F}u \rVert^2$이다. 또
$$
\varpi^{2k} = \sum_{r=0}^{k} \binom{k}{r}(2\pi\lVert \xi \rVert)^{2r}
$$
이므로 같은 번호에 의해 $\lVert u \rVert_k^2 = \sum_r \binom{k}{r}\lVert (2\pi\lVert \xi \rVert)^r\mathbf{F}u \rVert^2$이다. 이항계수는 $1$ 이상이고 $\binom{k}{\lfloor k/2 \rfloor}$ 이하이다.

**(1): 조밀성.** $u \in \mathbf{H}^s$와 $\varepsilon > 0$을 잡는다. 복소 (5)에 의해 $\lVert \varpi^s\mathbf{F}u - J\psi \rVert < \varepsilon$인 $\psi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$가 있다. $\varpi^{-s}\psi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$이므로 [[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (5)에 의해 $\mathsf{F}f = \varpi^{-s}\psi$인 $f \in \mathcal{S}(\mathbb{R}^n)$이 있고 $\lVert u - Jf \rVert_s < \varepsilon$이다.

$k \ge s$인 정수 $k$를 잡고, $\chi$를 $C(0, 1)$과 $B(0, 2)$의 [[smooth-bump-functions|범프 함수]], $\chi_l(x) = \chi(x/l)$이라 하자. 급감소함수 $g$에서 $\mathsf{D}_\alpha Jg = J\partial_\alpha g$이다([[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (4)와 (2)의 (i)). 곱의 미분법에 의해 $\partial_\alpha(\chi_lf) - \chi_l\partial_\alpha f$는, $\frac{1}{l}$ 이하의 수와 유계 함수와 급감소함수를 곱한 항의 유한 합이다. 따라서 복소 (7)에 의해 $J\partial_\alpha(\chi_lf)$는 $J\partial_\alpha f$로 수렴한다. (2)의 (ii)에 의해 $\lVert J(\chi_lf) - Jf \rVert_s \le \lVert J(\chi_lf) - Jf \rVert_k$는 $0$으로 수렴한다.

**(2)의 (iii).** $u \in \mathbf{H}^2$이면 복소 (6)을 두 번 써서 $f = \sum_j \mathsf{D}_j\mathsf{D}_ju$가 등식을 만족한다. 거꾸로 그런 $f$가 있다고 하자. 조밀성의 증명처럼 $\chi_lg$를 쓰면 등식은 급감소함수 $g$에서도 성립한다. $\psi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$에 대하여 $\mathsf{F}g = \psi$인 급감소함수 $g$를 잡으면
$$
\begin{aligned}
&\langle \mathbf{F}f, J\psi \rangle = \langle f, Jg \rangle = \langle u, J\operatorname{lap}g \rangle \\
&\quad = \langle \mathbf{F}u, J(-4\pi^2\lVert \xi \rVert^2\psi) \rangle
\end{aligned}
$$
이므로 곱 (1)의 (i)에 의해 $\mathbf{F}f = -4\pi^2\lVert \xi \rVert^2\mathbf{F}u$이다. 곱 (2)의 (vi)에 의해 $\varpi^2\mathbf{F}u = \mathbf{F}u - \mathbf{F}f$가 $\mathbf{L}^2$에 있으므로 $u \in \mathbf{H}^2$이고 $\lVert u \rVert_2 = \lVert u - f \rVert$이다. $f$는 등식으로 정해지므로 앞의 합과 같다.

**(3).** $\theta = 0$, $\theta = 1$, $r = t$이면 자명하다. 나머지 경우 첫 부등식은 곱 (4)를 함수 $\varpi^{t-r}$과 원소 $\varpi^r\mathbf{F}u$에 쓴 것이다. 곱 (2)의 (v)에 의해 $\varpi^{t-r}(\varpi^r\mathbf{F}u) = \varpi^t\mathbf{F}u$이고, $\theta(t - r) = s - r$이다. 둘째 부등식은 $\lVert \xi \rVert^{t-r}$과 $\lVert \xi \rVert^r\mathbf{F}u$에 같은 것을 쓴다. 마지막 부등식에서는 $a = \lVert u \rVert_r$, $b = \lVert u \rVert_t$로 두고 [[weighted-am-gm-inequality|가중 산술–기하 평균 부등식]]의 (1)을 쓰면
$$
\begin{aligned}
&a^{1-\theta}b^\theta = \bigl(\varepsilon^{-\theta/(1-\theta)}a\bigr)^{1-\theta}(\varepsilon b)^\theta \\
&\quad \le \varepsilon^{-\theta/(1-\theta)}a + \varepsilon b
\end{aligned}
$$
이다. $a$나 $b$가 $0$이면 왼쪽이 $0$이다.

**(4): 상수.** $(1 + \lVert \xi \rVert)^2 \le 2(1 + \lVert \xi \rVert^2) \le 2\varpi^2$이므로 $\varpi^{-2s} \le 2^s(1 + \lVert \xi \rVert)^{-2s}$이고, $2s > n$이면 급감소함수 항목의 (1)에 의해 적분이 유한하다. $2s \le n$이면 $\lVert \xi \rVert > 1$에서 $\varpi \le (1 + 4\pi^2)^{1/2}\lVert \xi \rVert$이므로 $\varpi^{-2s} \ge \varpi^{-n} \ge (1 + 4\pi^2)^{-n/2}\lVert \xi \rVert^{-n}$이고, [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)의 (ii)에 의해 적분은 $\infty$이다. $n = 1$이면 $\int \frac{d\xi}{1 + 4\pi^2\xi^2} = \frac{1}{2\pi}\cdot\pi = \frac{1}{2}$이다. $n = 3$이면 $\rho = 2\pi\lVert \xi \rVert$로 두어
$$
\begin{aligned}
c_{3,2}^2 &= \frac{4\pi}{(2\pi)^3}\int_0^\infty \frac{\rho^2}{(1 + \rho^2)^2}\,d\rho \\
&= \frac{1}{2\pi^2}\cdot\frac{\pi}{4} = \frac{1}{8\pi}
\end{aligned}
$$
이다.

**(4)의 (i).** $x \in \mathbb{R}^n$에 대하여 $e_x(\xi) = \exp(2\pi i\langle x, \xi \rangle)$, $k_x = \varpi^{-s}\overline{e_x}$라 하자. $\lVert Jk_x \rVert = c_{n,s}$이다. $u \in \mathbf{H}^s$에 대하여 $f_u(x) = \langle \varpi^s\mathbf{F}u, Jk_x \rangle$로 두면 $|f_u(x)| \le c_{n,s}\lVert u \rVert_s$이고
$$
\begin{aligned}
&|f_u(x) - f_u(y)|^2 \\
&\quad \le \lVert u \rVert_s^2\int_{\mathbb{R}^n} \varpi^{-2s}|e_x - e_y|^2
\end{aligned}
$$
이다. $|e_x(\xi) - e_y(\xi)|$는 $2$ 이하이고 $2\pi\lVert x - y \rVert\lVert \xi \rVert$ 이하이다. 적분을 $\lVert \xi \rVert \le \rho$인 부분과 나머지로 나누면 첫 부분은 $(2\pi\rho\lVert x - y \rVert)^2c_{n,s}^2$ 이하이고, 나머지는 $4\int_{\{\lVert \xi \rVert > \rho\}} \varpi^{-2s}$ 이하이며 $\rho$를 크게 잡으면 작다. 따라서 $f_u$는 고르게 연속이다.

$\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$를 고정하면 $\langle u, J\varphi \rangle$와 $\int f_u\overline{\varphi}$는 모두 $\mathbf{H}^s$에서 $u$에 대하여 연속이고 선형이다. $u = Jg$, $g \in \mathcal{S}(\mathbb{R}^n)$이면 $f_u(x) = \int \mathsf{F}g\,e_x = g(x)$이므로(푸리에 반전 공식의 (3)) 둘은 같다. (1)의 조밀성에 의해 모든 $u \in \mathbf{H}^s$에서 같다. 따라서 모든 공 $B(0, l)$에서 $u$의 제한은 $f_u$의 제한이 주는 원소이고, 변환 (2)의 (iv)에 의해 $u = Jf_u$이다. 연속함수는 그것이 주는 원소로 정해진다(복소 (4)).

**(4)의 (ii).** 고른 연속은 보였다. $\varepsilon > 0$이면 (1)에 의해 $c_{n,s}\lVert u - J\varphi \rVert_s < \varepsilon$인 $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$가 있다. (i)에 의해 $|f - \varphi| < \varepsilon$이고 $\varphi$는 콤팩트 집합 밖에서 $0$이다.

**(4)의 (iii).** $k = 1$이라 하자. $b_j = 2\pi i\,\xi_j\varpi^{-1}$은 $|b_j| \le 1$이고, $\mathsf{D}_ju$가 있으며 $\varpi^{s-1}\mathbf{F}\mathsf{D}_ju = b_j\varpi^s\mathbf{F}u$이므로 $\mathsf{D}_ju \in \mathbf{H}^{s-1}$이다. $s - 1 > n/2$이므로 그 함수 $f_j$가 있고, 복소 (7)에 의해
$$
\begin{aligned}
f_j(x) &= \langle b_j\varpi^s\mathbf{F}u, J(\varpi^{-(s-1)}\overline{e_x}) \rangle \\
&= \langle \varpi^s\mathbf{F}u, J(\varpi^{-s}\,\overline{2\pi i\,\xi_je_x}) \rangle
\end{aligned}
$$
이다. $t \ne 0$인 실수와 $j$번째 표준기저 벡터 $\mathbf{e}_j$에 대하여
$$
\begin{aligned}
&\Bigl|\frac{f(x + t\mathbf{e}_j) - f(x)}{t} - f_j(x)\Bigr|^2 \\
&\quad \le \lVert u \rVert_s^2\int_{\mathbb{R}^n} \varpi^{-2s}|d_t|^2, \\
&d_t(\xi) = \frac{\exp(2\pi it\xi_j) - 1}{t} - 2\pi i\,\xi_j
\end{aligned}
$$
이다. $|\exp(iy) - 1| \le |y|$이므로 $|d_t| \le 4\pi|\xi_j| \le 2\varpi$이다. 또 실수 $y$에서 $\exp(iy) - 1 - iy = i\int_0^y (\exp(i\sigma) - 1)\,d\sigma$의 절댓값은 $y^2/2$ 이하이므로 $|d_t| \le 2\pi^2|t|\xi_j^2$이다. $\varpi^{-2(s-1)}$이 적분가능하므로 (i)에서처럼 공의 안팎을 나누면 오른쪽은 $t \to 0$일 때 $0$으로 간다. 따라서 $\partial_jf = f_j$이고 이것은 연속이므로 $f$는 연속미분가능하다. $k \ge 2$이면 $\partial_jf$는 $\mathsf{D}_ju \in \mathbf{H}^{s-1}$의 함수이고 $s - 1 > (k - 1) + n/2$이므로 귀납법을 쓴다.

**(4)의 (iv).** 변환 (2)의 (iii)에 의해 오른쪽이 정하는 함수는 연속이고 $u$를 준다. (i)의 유일성에 의해 그것은 $f$이다.

**(5).** $a = \lVert (2\pi\lVert \xi \rVert)^{s_0}\mathbf{F}u \rVert$, $b = \lVert (2\pi\lVert \xi \rVert)^{s_1}\mathbf{F}u \rVert$라 하고 $\rho > 0$이라 하자. 먼저 $u = Jg$, $g \in \mathcal{S}(\mathbb{R}^n)$이라 하자. $f(x) = \int \mathsf{F}g\,e_x$를 $2\pi\lVert \xi \rVert < \rho$인 부분과 $2\pi\lVert \xi \rVert > \rho$인 부분으로 나누고 각각 코시–슈바르츠 부등식을 쓰면 $|f(x)|$는
$$
\begin{aligned}
&a\Bigl(\int_{\{2\pi\lVert \xi \rVert < \rho\}} (2\pi\lVert \xi \rVert)^{-2s_0}\,d\xi\Bigr)^{1/2} \\
&\quad + b\Bigl(\int_{\{2\pi\lVert \xi \rVert > \rho\}} (2\pi\lVert \xi \rVert)^{-2s_1}\,d\xi\Bigr)^{1/2}
\end{aligned}
$$
이하이다. 극좌표 적분의 (3)에 의해 이 값은
$$
\begin{aligned}
&\frac{(n\kappa_n)^{1/2}}{(2\pi)^{n/2}}\Bigl(\frac{a\,\rho^{n/2-s_0}}{\sqrt{n - 2s_0}} \\
&\qquad + \frac{b\,\rho^{-(s_1-n/2)}}{\sqrt{2s_1 - n}}\Bigr)
\end{aligned}
$$
이다. $|f(x)|$, $a$, $b$는 모두 $\mathbf{H}^{s_1}$의 노름으로 $u$에 대하여 연속이므로 (1)의 조밀성에 의해 이 부등식은 모든 $u \in \mathbf{H}^{s_1}$에서 성립한다.

$a$나 $b$가 $0$이면 곱 (7)에 의해 $\mathbf{F}u = 0$이므로 $f = 0$이다. 둘 다 양수이면 $\rho = (b/a)^{1/(s_1-s_0)}$로 둔다. $n/2 - s_0 = \theta(s_1 - s_0)$이고 $s_1 - n/2 = (1 - \theta)(s_1 - s_0)$이므로 두 항 모두 $a^{1-\theta}b^\theta$에 상수를 곱한 것이 된다. $(2\pi\lVert \xi \rVert)^{s_i} \le \varpi^{s_i}$에서 둘째 부등식이 나온다. 특별한 경우는 $\kappa_1 = 2$, $\kappa_2 = \pi$, $\kappa_3 = \frac{4}{3}\pi$와 (2), 변환 (3)의 (iii)을 넣은 것이다.

**(6)의 준비.** $f, g \in \mathcal{S}(\mathbb{R}^n)$이고 $\Phi = \mathsf{F}f$, $\Gamma = \mathsf{F}g$라 하자. [[convolution-on-rn|ℝⁿ 의 합성곱]]의 (2), (4)와 푸리에 반전 공식의 (5)에 의해 $\Phi * \Gamma \in \mathcal{S}(\mathbb{R}^n)$이고 $\mathsf{F}(\Phi * \Gamma)(x) = f(-x)g(-x)$이다. 한 번 더 변환하면
$$
\mathsf{F}(fg) = \Phi * \Gamma
$$
이다. $\mathbb{R}^{n+1}$의 벡터 $(1, 2\pi a)$와 $(1, 2\pi b)$에 삼각부등식을 쓰면 $\varpi(a + b) \le \varpi(a) + \varpi(b)$이다. 또 $p, q \ge 0$이면
$$
(p + q)^s \le M_s(p^s + q^s)
$$
이다. $p + q = 1$인 경우만 보면 된다. $s \le 1$이면 $p^s \ge p$, $q^s \ge q$이다. $s > 1$이면 [[derivative-and-monotonicity|도함수와 증가·감소]]에 의해 $p^s + (1 - p)^s$은 $p = \frac{1}{2}$에서 최솟값 $2^{1-s}$을 갖는다.

$|\Phi|$, $|\Gamma|$와 여기에 $\varpi$의 거듭제곱을 곱한 함수는 연속이고 유계이며 절대적분가능하다. 이런 함수 $h$, $k$에 대하여 변환 (6)의 (i)에 의해 $\lVert J(h * k) \rVert \le \int |h| \cdot \lVert Jk \rVert$이고, $h * k = k * h$이다. 또 코시–슈바르츠 부등식에 의해
$$
\begin{gathered}
\int |\Phi| \le c_{n,s}\lVert Jf \rVert_s, \\
\int \varpi^{r-s}|\Gamma| \le c_{n,s}\lVert Jg \rVert_r
\end{gathered}
$$
이다.

**(6)의 (ii).** 상한의 정의에서 $|\langle \mathbf{F}u, J\varphi \rangle| = |\langle \varpi^s\mathbf{F}u, J(\varpi^{-s}\varphi) \rangle| \le c_{n,s}\lVert u \rVert_s$이므로 $A(u) \le c_{n,s}\lVert u \rVert_s$이다. $\chi_l$이 (1)의 것이면 $f(x)$는 $\langle \varpi^s\mathbf{F}u, J(\varpi^{-s}\chi_l\overline{e_x}) \rangle = \langle \mathbf{F}u, J(\chi_l\overline{e_x}) \rangle$의 극한이므로 $|f(x)| \le A(u)$이다.

$\mathbf{F}u = Jw$이고 $w$가 연속이면 $A(u) \le \int |w|$이다. 거꾸로 $\delta > 0$이고 $\varphi = \chi_l\,w/(|w| + \delta)$이면 $|\varphi| \le 1$이고
$$
\begin{aligned}
\langle Jw, J\varphi \rangle &= \int \frac{\chi_l|w|^2}{|w| + \delta} \\
&\ge \int \chi_l(|w| - \delta)
\end{aligned}
$$
이다. $\delta \to 0$, $l \to \infty$의 순서로 보내면 $A(u) \ge \int |w|$이다.

$f, g \in \mathcal{S}(\mathbb{R}^n)$이면 준비에 의해
$$
\begin{aligned}
\varpi^s|\mathsf{F}(fg)| &\le M_s\bigl((\varpi^s|\Phi|) * |\Gamma| \\
&\qquad + |\Phi| * (\varpi^s|\Gamma|)\bigr)
\end{aligned}
$$
이므로 (ii)의 부등식이 $u = Jf$, $v = Jg$에서 성립한다. $A(u) = \int |\Phi|$이기 때문이다.

일반적인 $u$, $v$로 넓히는 일은 (iv)를 보인 뒤에 한다.

**(6)의 (iv).** 먼저 $u = Jf$, $z = Jg$, $f, g \in \mathcal{S}(\mathbb{R}^n)$이라 하자. $\xi = a + b$라 하자. $\varpi(a) \le \varpi(b)$이면 $\varpi(\xi)^r \le 2^r\varpi(b)^r$이다. $\varpi(a) > \varpi(b)$이면 $r \le s$이므로 $\varpi(\xi)^r \le 2^r\varpi(a)^s\varpi(a)^{r-s} \le 2^r\varpi(a)^s\varpi(b)^{r-s}$이다. 따라서
$$
\begin{aligned}
&\varpi^r|\mathsf{F}(fg)| \\
&\quad \le 2^r\,|\Phi| * (\varpi^r|\Gamma|) \\
&\qquad + 2^r\,(\varpi^s|\Phi|) * (\varpi^{r-s}|\Gamma|)
\end{aligned}
$$
이고, 준비의 어림들에 의해 $\lVert J(fg) \rVert_r \le 2^{r+1}c_{n,s}\lVert u \rVert_s\lVert z \rVert_r$이다.

$f \in \mathcal{S}(\mathbb{R}^n)$을 고정하자. $Jg$에 $J(fg)$를 대응시키는 사상은 $\mathbf{H}^r$의 조밀한 부분공간에서 $\mathbf{H}^r$로 가는 유계 선형사상이므로 [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 $\mathbf{H}^r$로 늘어난다. 늘인 사상과 $\mathsf{M}_f$는 모두 $\mathbf{H}^r$에서 $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$로 연속이고 조밀한 곳에서 같으므로 같다. 따라서 모든 $z \in \mathbf{H}^r$에서 부등식이 성립한다. 이제 $z$를 고정하고 $u = Jf$에 $\mathsf{M}_fz$를 대응시키는 사상을 $\mathbf{H}^s$로 늘인다. $u$의 함수 $f$에 대하여 $\lVert \mathsf{M}_fz \rVert \le c_{n,s}\lVert u \rVert_s\lVert z \rVert$이므로 같은 까닭으로 늘인 사상은 $\mathsf{M}_fz$이다.

**(6)의 (i)–(iii).** $r = s$인 (iv)에 의해 $u, v \in \mathbf{H}^s$이면 $J(fg) = \mathsf{M}_fv \in \mathbf{H}^s$이고, 이 원소는 $\mathbf{H}^s$의 노름으로 $(u, v)$에 대하여 연속이다. $|A(u) - A(u')| \le A(u - u') \le c_{n,s}\lVert u - u' \rVert_s$이므로 (ii)의 부등식의 두 쪽은 $(u, v)$에 대하여 연속이다. 급감소함수에서 성립하므로 모든 $u$, $v$에서 성립한다. $A(u) \le c_{n,s}\lVert u \rVert_s$를 넣으면 (i)이다.

(iii) 켤레는 $\mathbf{H}^s$의 노름을 보존하므로 (i)을 되풀이해 쓰면 상수항이 없는 단항식이 $\mathbf{H}^s$의 원소를 준다. 단항식의 차는 인수를 하나씩 바꾸어
$$
\begin{aligned}
&f_1 \cdots f_N - g_1 \cdots g_N \\
&\quad = \sum_{i=1}^{N} g_1 \cdots g_{i-1} \\
&\qquad\qquad \cdot (f_i - g_i)f_{i+1} \cdots f_N
\end{aligned}
$$
으로 적는다. 각 $f_i$는 $f$나 $\overline{f}$, $g_i$는 같은 꼴의 $g$나 $\overline{g}$이므로 (i)에 의해 노름은 $N C_s^{N-1}L^{N-1}\lVert u - v \rVert_s$ 이하이다.

**(7).** $|\varpi^sm| \le \beta\varpi^{s+r}$이므로 곱 (2)의 (iii)과 (v)에 의해 $m\mathbf{F}u$가 있고 $\varpi^s(m\mathbf{F}u) = (\varpi^sm)\mathbf{F}u$의 노름은 $\beta\lVert u \rVert_{s+r}$ 이하이다. 수렴은 곱 (5)를 $\varpi^sm_l$과 $\varpi^{s+r}$에 쓴 것이다.
:::

## 예시와 반례

:::example[n = 1 에서 상수 1/2 에 닿는 함수]
$f(x) = \exp(-|x|)$이면 $\int |f|^2 = 1$이고, $f$의 약한 도함수의 크기는 $x \ne 0$에서 $\exp(-|x|)$이므로 $\lVert Jf \rVert_1^2 = 1 + 1 = 2$입니다. (4)의 부등식은 $|f(0)|^2 \le \frac{1}{2}\cdot 2 = 1$이고, $f(0) = 1$이므로 등호가 성립합니다.
:::

:::example[n = 3 에서 상수 1/(8π) 에 닿는 원소]
$n = 3$이고 $\mathbf{F}u = J(\varpi^{-4})$라 합시다. $\varpi^{-4}$은 절대적분가능하므로 (4)의 (iv)에 의해 $f(0) = \int \varpi^{-4} = \frac{1}{8\pi}$입니다. $\lVert u \rVert_2^2 = \int \varpi^{4}\varpi^{-8} = \frac{1}{8\pi}$이므로 $|f(0)|^2 = c_{3,2}^2\lVert u \rVert_2^2$입니다. 코시–슈바르츠 부등식의 등호는 $\varpi^s\mathbf{F}u$가 $\varpi^{-s}$의 상수배일 때 나옵니다.
:::

:::counterexample[n = 2, s = 1 에서는 연속이 아닐 수 있다]
$s = n/2$이면 (4)를 쓸 수 없습니다. $n = 2$일 때 $0 < \lVert x \rVert < 1/e$에서 $\ln(\ln(1/\lVert x \rVert))$인 함수는 $\mathbf{H}^1_0(B(0, 1/e))$의 원소를 주고([[unbounded-function-of-finite-energy|유계가 아닌 유한 에너지 함수]]의 (1)), 이것을 $0$으로 늘인 것은 $\mathbf{H}^1(\mathbb{R}^2)$의 원소입니다. 그러나 같은 항목의 (2)에 의해 $0$의 둘레에서 연속함수가 주는 원소가 아닙니다.
:::

:::counterexample[아그몬 부등식에서 지수를 바꾸면 깨진다]
$n = 3$에서 상수 $C$가 있어 모든 $u \in \mathbf{H}^2$에서 $|f| \le C\lVert \mathsf{D}u \rVert$라고 해 봅시다. $f \ne 0$을 $C_c^\infty(\mathbb{R}^3)$에서 잡고 $f_\lambda(x) = f(\lambda x)$로 두면 최댓값은 그대로인데 $\lVert \mathsf{D}Jf_\lambda \rVert^2 = \lambda^{2-3}\lVert \mathsf{D}Jf \rVert^2$은 $\lambda \to \infty$일 때 $0$으로 갑니다. 그러므로 그런 $C$는 없습니다. (5)의 (iii)의 오른쪽은 $\lambda$에 따라 변하지 않습니다.
:::

## 확인 질문

:::check[1 − lap 은 𝐇² 에서 𝐋² 로 가는 어떤 사상인가?]
(2)의 (iii)에 의해 $\lVert u - \operatorname{lap}u \rVert = \lVert u \rVert_2$이므로 노름을 보존하고, 변환 쪽에서 $\varpi^2$을 곱하는 일이므로 전사입니다. 역은 $\varpi^{-2}(\mathsf{D})$입니다.
:::

:::check[n = 3 에서 s 가 얼마보다 크면 𝐇^s 의 원소가 두 번 연속미분가능한 함수인가?]
(4)의 (iii)에서 $k = 2$이므로 $s > 2 + \frac{3}{2} = \frac{7}{2}$이면 됩니다. 정수로는 $s = 4$입니다.
:::

:::check[(6)의 (iv)에서 r = 0 이면 무슨 부등식인가?]
$\lVert \mathsf{M}_fz \rVert \le 2c_{n,s}\lVert u \rVert_s\lVert z \rVert$입니다. 이때에는 $|f| \le c_{n,s}\lVert u \rVert_s$에서 바로 상수 $c_{n,s}$를 얻으므로 (iv)의 상수가 가장 좋은 것은 아닙니다.
:::
