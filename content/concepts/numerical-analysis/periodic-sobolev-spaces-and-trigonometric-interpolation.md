---
title: 주기적 소볼레프 공간과 삼각다항식 보간
title_en: Periodic Sobolev Spaces and Trigonometric Interpolation
aliases: [주기적 소볼레프 공간, 삼각다항식 보간, 주파수 자르기, 겹침, periodic Sobolev space, trigonometric interpolation, spectral projection, aliasing]
kind: theorem
field: numerical-analysis
msc: ["65T40", "46E35", "42A15"]
level: grad
summary: "푸리에 계수의 감소로 주기함수의 매끄러움을 재는 공간을 정하고, 매끄러움이 반을 넘으면 연속함수가 되고 곱에 대해 닫혀 있음을 보인다. 높은 주파수를 자를 때와 등간격 점에서 삼각다항식으로 보간할 때의 오차를 계수로 적고, 매끄러움만큼 빠르게 줄어든다는 것을 증명한다. 자유 입자의 시간 변화는 이 공간에서 계수마다 수를 곱하는 일이 된다."
requires: [absolute-value, exponential-function, binomial-theorem, p-series, cauchy-schwarz-inequality, triangle-inequality-for-norm, modulus-of-complex-number, complex-conjugate, complex-exponential-function, lp-space-on-a-set, absolutely-summable-scalar-function, hilbert-space, orthonormal-family, orthonormal-basis-of-a-hilbert-space, uniform-limit-of-continuous-maps, trigonometric-polynomial, fourier-coefficients, decay-of-fourier-coefficients, mean-square-convergence, parseval-theorem, trapezoidal-rule-for-periodic-functions, complex-l2-and-sobolev-spaces]
proof: full
sources:
  - ref: blanes-casas-murua-splitting-methods
    loc: "1.6절 The time-dependent Schrödinger equation, p.18–20; 6.3절 Schrödinger equations, p.95"
    checked: original
    note: "주기 구간 [−π, π] 위의 슈뢰딩거 방정식을 등간격 점에서 삼각다항식으로 바꾸고, 운동에너지 부분을 이산 푸리에 변환 사이에서 대각행렬을 곱하는 것으로 계산하는 쓰임새가 p.19 에 있다. 변환 한 번의 연산이 'O(𝑀 log 𝑀) operations' 라는 것도 그곳에 있다. 출처의 M 은 점의 수이고 이 항목의 M 은 가장 높은 주파수이다. 공간의 정의와 (1)–(7)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbf{L}^2((0, 2\pi); \mathbb{C})$와 $f \in \mathcal{R}^2((0, 2\pi); \mathbb{C})$가 정하는 원소 $Jf$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이다. 이 공간을 $\mathbf{L}^2_{\mathrm{per}}$로, 그 노름을 $\lVert \cdot \rVert$로 쓴다. $\mathbb{R}$에서 정의된 함수는 $(0, 2\pi)$로 제한해 $Jf$를 만든다. 정수 $\nu$에 대하여 $e_\nu(x) = \exp(i\nu x)$이고, $u \in \mathbf{L}^2_{\mathrm{per}}$의 **푸리에 계수**를
$$
\widehat{u}(\nu) = \frac{1}{2\pi}\langle u, Je_\nu \rangle
$$
로 정한다. $f$가 적분가능한 $2\pi$-주기함수이면 $\widehat{Jf}(\nu)$는 [[fourier-coefficients|푸리에 계수]] $\hat{f}(\nu)$이다. 정수 전체에 걸친 합은 모두 [[absolutely-summable-scalar-function|절대합가능한 함수의 합]]이다.

**주기적 소볼레프 공간.** 실수 $s \ge 0$에 대하여
$$
\begin{aligned}
&\mathbf{H}^s_{\mathrm{per}} = \Bigl\{ u \in \mathbf{L}^2_{\mathrm{per}} : \\
&\quad \sum_{\nu \in \mathbb{Z}}(1 + \nu^2)^s|\widehat{u}(\nu)|^2 < \infty \Bigr\}, \\
&\lVert u \rVert_s = \Bigl( 2\pi\sum_{\nu \in \mathbb{Z}}(1 + \nu^2)^s|\widehat{u}(\nu)|^2 \Bigr)^{1/2}
\end{aligned}
$$
로 정하고 $\mathbf{H}^s_{\mathrm{per}}$를 차수 $s$의 **주기적 소볼레프 공간**(periodic Sobolev space)이라 한다. 다른 소볼레프 공간의 노름과 함께 쓸 때는 $\lVert \cdot \rVert_{s,\mathrm{per}}$로 쓴다. 정수 $M \ge 0$에 대하여 $\mathcal{T}_M$은 $|\nu| \le M$인 $e_\nu$들의 일차결합, 곧 차수가 $M$ 이하인 [[trigonometric-polynomial|삼각다항식]] 전체의 공간이다. 삼각다항식 $p$는 $Jp$와 같은 것으로 본다.

**자르기와 보간.** $P_Mu = \sum_{|\nu| \le M}\widehat{u}(\nu)e_\nu \in \mathcal{T}_M$으로 둔다. $N = 2M + 1$이고 $x_j = 2\pi j/N$($0 \le j < N$)이라 하자. $2\pi$-주기함수 $g : \mathbb{R} \to \mathbb{C}$에 대하여, 모든 $j$에서 $p(x_j) = g(x_j)$인 $p \in \mathcal{T}_M$을 $I_Mg$로 쓰고 $g$의 **삼각다항식 보간**(trigonometric interpolation)이라 한다((6)의 (i)에 의해 하나 있다).

다음이 성립한다. 아래에서 $s \ge 0$은 실수이다.

1. (기본 성질)
   - (i) $\mathbf{H}^s_{\mathrm{per}}$는 $2\pi\sum_\nu(1 + \nu^2)^s\widehat{u}(\nu)\overline{\widehat{v}(\nu)}$를 내적으로 하는 힐베르트 공간이고, $\mathbf{H}^0_{\mathrm{per}} = \mathbf{L}^2_{\mathrm{per}}$, $\lVert u \rVert_0 = \lVert u \rVert$이다. $0 \le r \le s$이면 $\mathbf{H}^s_{\mathrm{per}} \subseteq \mathbf{H}^r_{\mathrm{per}}$이고 $\lVert u \rVert_r \le \lVert u \rVert_s$이다. $u \in \mathbf{H}^s_{\mathrm{per}}$이면 $M \to \infty$일 때 $\lVert u - P_Mu \rVert_s \to 0$이다.
   - (ii) $u \in \mathbf{H}^{s+1}_{\mathrm{per}}$이면 계수가 $i\nu\,\widehat{u}(\nu)$인 $\mathsf{D}u \in \mathbf{H}^s_{\mathrm{per}}$가 하나 있고 $\lVert u \rVert_{s+1}^2 = \lVert u \rVert_s^2 + \lVert \mathsf{D}u \rVert_s^2$이다. $u, v \in \mathbf{H}^1_{\mathrm{per}}$이면 $\langle \mathsf{D}u, v \rangle = -\langle u, \mathsf{D}v \rangle$이다.
   - (iii) $f : \mathbb{R} \to \mathbb{C}$가 $2\pi$-주기이고 [[decay-of-fourier-coefficients|m번 연속미분가능]]하면($m \ge 1$) $Jf \in \mathbf{H}^m_{\mathrm{per}}$이고 $1 \le j \le m$에서 $\mathsf{D}^jJf = Jf^{(j)}$이다.
2. (연속함수가 된다) $s > \tfrac{1}{2}$이고
   $$
   c_s = \Bigl( \frac{1}{2\pi}\sum_{\nu \in \mathbb{Z}}(1 + \nu^2)^{-s} \Bigr)^{1/2}
   $$
   이라 하자. $u \in \mathbf{H}^s_{\mathrm{per}}$이면 $\sum_\nu|\widehat{u}(\nu)| \le c_s\lVert u \rVert_s$이고, $f(x) = \sum_\nu\widehat{u}(\nu)e_\nu(x)$는 연속인 $2\pi$-주기함수이며 $u = Jf$, 모든 $x$에서 $|f(x)| \le c_s\lVert u \rVert_s$이다. $u = Jf$인 연속 $2\pi$-주기함수는 이것 하나이다. $s > \tfrac{1}{2}$일 때 $\mathbf{H}^s_{\mathrm{per}}$의 원소를 이 함수와 같은 것으로 본다.
3. (곱)
   - (i) $s > \tfrac{1}{2}$이고 $f, g \in \mathbf{H}^s_{\mathrm{per}}$이면 $fg, \overline{f} \in \mathbf{H}^s_{\mathrm{per}}$이고
     $$
     \begin{aligned}
     \lVert fg \rVert_s &\le 2^{s+1}c_s\lVert f \rVert_s\lVert g \rVert_s, \\
     \lVert \overline{f} \rVert_s &= \lVert f \rVert_s
     \end{aligned}
     $$
     이다.
   - (ii) $m \ge 1$이 정수이고 $a : \mathbb{R} \to \mathbb{C}$가 $2\pi$-주기이며 $m$번 연속미분가능하고 $0 \le j \le m$에서 $|a^{(j)}| \le A_j$라 하자. $u \in \mathbf{H}^m_{\mathrm{per}}$이면 $\mathsf{M}_au \in \mathbf{H}^m_{\mathrm{per}}$이고
     $$
     \begin{aligned}
     &\mathsf{D}(\mathsf{M}_au) = \mathsf{M}_a\mathsf{D}u + \mathsf{M}_{a'}u, \\
     &\lVert \mathsf{M}_au \rVert_m \\
     &\ \le \sum_{j=0}^{m}\binom{m}{j}A_j\,\lVert u \rVert_m
     \end{aligned}
     $$
     이다. $\mathsf{M}_a$는 $a$를 곱하는 작용소이다.
4. (자유 입자의 시간 변화) 실수 $t$에 대하여 $U_0(t)u$를 계수가 $\exp(-\tfrac{i}{2}\nu^2t)\widehat{u}(\nu)$인 원소라 하자.
   - (i) $U_0(t)$는 모든 $\mathbf{H}^s_{\mathrm{per}}$를 자신 위로 보내고 $\lVert U_0(t)u \rVert_s = \lVert u \rVert_s$이다. $U_0(t + t') = U_0(t)U_0(t')$, $U_0(0)u = u$이고, $u \in \mathbf{H}^s_{\mathrm{per}}$이면 $t$에서의 값이 $U_0(t)u$인 함수 $\mathbb{R} \to \mathbf{H}^s_{\mathrm{per}}$는 연속이다.
   - (ii) $u \in \mathbf{H}^{s+2}_{\mathrm{per}}$이면 $\mathbf{H}^s_{\mathrm{per}}$의 노름으로 $t$에 대하여 미분할 수 있고 $i\tfrac{d}{dt}U_0(t)u = -\tfrac{1}{2}\mathsf{D}^2U_0(t)u$이다. 도함수는 $\mathbf{H}^s_{\mathrm{per}}$의 값을 갖는 연속함수이다.
   - (iii) $U_0(t)\mathcal{T}_M = \mathcal{T}_M$이고 $P_MU_0(t) = U_0(t)P_M$이다.
5. (**자르기의 오차**) $0 \le r \le s$이고 $u \in \mathbf{H}^s_{\mathrm{per}}$이면
   $$
   \begin{aligned}
   &\lVert u - P_Mu \rVert_r \\
   &\quad \le (M + 1)^{-(s-r)}\lVert u \rVert_s
   \end{aligned}
   $$
   이다.
6. (**보간**)
   - (i) 모든 $2\pi$-주기함수 $g$에 $I_Mg$가 정확히 하나 있고, $|\nu| \le M$에서 그 계수는
     $$
     \begin{aligned}
     &\widehat{I_Mg}(\nu) \\
     &= \frac{1}{N}\sum_{j=0}^{N-1}g(x_j)\exp(-i\nu x_j)
     \end{aligned}
     $$
     이다. $p \in \mathcal{T}_M$이면 $I_Mp = p$이다.
   - (ii) $\lVert I_Mg \rVert^2 = \dfrac{2\pi}{N}\displaystyle\sum_{j=0}^{N-1}|g(x_j)|^2$이다.
   - (iii) (**겹침**, aliasing) $s > \tfrac{1}{2}$, $u \in \mathbf{H}^s_{\mathrm{per}}$, $|\nu| \le M$이면 $\widehat{I_Mu}(\nu) = \sum_{l \in \mathbb{Z}}\widehat{u}(\nu + Nl)$이다.
   - (iv) $s > \tfrac{1}{2}$, $0 \le r \le s$, $u \in \mathbf{H}^s_{\mathrm{per}}$이면
     $$
     \begin{aligned}
     &\lVert u - I_Mu \rVert_r \\
     &\quad \le C_s(M + 1)^{-(s-r)}\lVert u \rVert_s, \\
     &C_s = \Bigl( 1 + 2\sum_{l=1}^{\infty}l^{-2s} \Bigr)^{1/2}
     \end{aligned}
     $$
     이다.
7. (**계수가 등비수열로 줄 때**) $0 < \rho < 1$, $B \ge 0$이고 모든 $\nu$에서 $|\widehat{u}(\nu)| \le B\rho^{|\nu|}$이면 $u$는 모든 $\mathbf{H}^s_{\mathrm{per}}$에 들고, $\lVert u - P_Mu \rVert$와 $\lVert u - I_Mu \rVert$는 모두
   $$
   \frac{\sqrt{20\pi}\,B}{(1 - \rho)^{3/2}}\,\rho^{M+1}
   $$
   이하이다.
:::

:::english
Let $\mathbf{L}^2_{\mathrm{per}}$ denote $\mathbf{L}^2((0, 2\pi); \mathbb{C})$ with norm $\lVert \cdot \rVert$, and let $Jf$ be the element given by $f \in \mathcal{R}^2((0, 2\pi); \mathbb{C})$; functions on $\mathbb{R}$ are restricted to $(0, 2\pi)$. For integers $\nu$ put $e_\nu(x) = \exp(i\nu x)$ and define the **Fourier coefficients** $\widehat{u}(\nu) = \frac{1}{2\pi}\langle u, Je_\nu \rangle$. If $f$ is an integrable $2\pi$-periodic function, then $\widehat{Jf}(\nu) = \hat{f}(\nu)$. Sums over all integers are sums of absolutely summable functions.

For real $s \ge 0$ the **periodic Sobolev space** $\mathbf{H}^s_{\mathrm{per}}$ consists of the $u \in \mathbf{L}^2_{\mathrm{per}}$ with $\sum_\nu(1 + \nu^2)^s|\widehat{u}(\nu)|^2 < \infty$, and $\lVert u \rVert_s = \bigl( 2\pi\sum_\nu(1 + \nu^2)^s|\widehat{u}(\nu)|^2 \bigr)^{1/2}$, also written $\lVert \cdot \rVert_{s,\mathrm{per}}$. For an integer $M \ge 0$ let $\mathcal{T}_M$ be the space of trigonometric polynomials of degree at most $M$; a trigonometric polynomial $p$ is identified with $Jp$. Put $P_Mu = \sum_{|\nu| \le M}\widehat{u}(\nu)e_\nu$. Let $N = 2M + 1$ and $x_j = 2\pi j/N$ for $0 \le j < N$. For a $2\pi$-periodic function $g : \mathbb{R} \to \mathbb{C}$ the **trigonometric interpolation** $I_Mg$ is the $p \in \mathcal{T}_M$ with $p(x_j) = g(x_j)$ for all $j$.

The following hold, where $s \ge 0$ is real.

1. (Basic properties)
   - (i) $\mathbf{H}^s_{\mathrm{per}}$ is a Hilbert space with inner product $2\pi\sum_\nu(1 + \nu^2)^s\widehat{u}(\nu)\overline{\widehat{v}(\nu)}$; $\mathbf{H}^0_{\mathrm{per}} = \mathbf{L}^2_{\mathrm{per}}$ and $\lVert u \rVert_0 = \lVert u \rVert$. If $0 \le r \le s$, then $\mathbf{H}^s_{\mathrm{per}} \subseteq \mathbf{H}^r_{\mathrm{per}}$ and $\lVert u \rVert_r \le \lVert u \rVert_s$. For $u \in \mathbf{H}^s_{\mathrm{per}}$, $\lVert u - P_Mu \rVert_s \to 0$ as $M \to \infty$.
   - (ii) For $u \in \mathbf{H}^{s+1}_{\mathrm{per}}$ there is exactly one $\mathsf{D}u \in \mathbf{H}^s_{\mathrm{per}}$ with coefficients $i\nu\,\widehat{u}(\nu)$, and $\lVert u \rVert_{s+1}^2 = \lVert u \rVert_s^2 + \lVert \mathsf{D}u \rVert_s^2$. If $u, v \in \mathbf{H}^1_{\mathrm{per}}$, then $\langle \mathsf{D}u, v \rangle = -\langle u, \mathsf{D}v \rangle$.
   - (iii) If $f : \mathbb{R} \to \mathbb{C}$ is $2\pi$-periodic and $m$ times continuously differentiable ($m \ge 1$), then $Jf \in \mathbf{H}^m_{\mathrm{per}}$ and $\mathsf{D}^jJf = Jf^{(j)}$ for $1 \le j \le m$.
2. (Continuity) Let $s > \tfrac{1}{2}$ and $c_s = \bigl( \frac{1}{2\pi}\sum_\nu(1 + \nu^2)^{-s} \bigr)^{1/2}$. If $u \in \mathbf{H}^s_{\mathrm{per}}$, then $\sum_\nu|\widehat{u}(\nu)| \le c_s\lVert u \rVert_s$, the function $f = \sum_\nu\widehat{u}(\nu)e_\nu$ is continuous and $2\pi$-periodic, $u = Jf$ and $|f(x)| \le c_s\lVert u \rVert_s$ for all $x$. It is the only continuous $2\pi$-periodic function with $u = Jf$. For $s > \tfrac{1}{2}$ we identify elements of $\mathbf{H}^s_{\mathrm{per}}$ with these functions.
3. (Products)
   - (i) If $s > \tfrac{1}{2}$ and $f, g \in \mathbf{H}^s_{\mathrm{per}}$, then $fg, \overline{f} \in \mathbf{H}^s_{\mathrm{per}}$, $\lVert fg \rVert_s \le 2^{s+1}c_s\lVert f \rVert_s\lVert g \rVert_s$ and $\lVert \overline{f} \rVert_s = \lVert f \rVert_s$.
   - (ii) Let $m \ge 1$ be an integer and let $a : \mathbb{R} \to \mathbb{C}$ be $2\pi$-periodic and $m$ times continuously differentiable with $|a^{(j)}| \le A_j$ for $0 \le j \le m$. If $u \in \mathbf{H}^m_{\mathrm{per}}$, then $\mathsf{M}_au \in \mathbf{H}^m_{\mathrm{per}}$, $\mathsf{D}(\mathsf{M}_au) = \mathsf{M}_a\mathsf{D}u + \mathsf{M}_{a'}u$ and $\lVert \mathsf{M}_au \rVert_m \le \sum_{j=0}^{m}\binom{m}{j}A_j\,\lVert u \rVert_m$, where $\mathsf{M}_a$ is multiplication by $a$.
4. (Free evolution) For real $t$ let $U_0(t)u$ be the element with coefficients $\exp(-\tfrac{i}{2}\nu^2t)\widehat{u}(\nu)$.
   - (i) $U_0(t)$ maps every $\mathbf{H}^s_{\mathrm{per}}$ onto itself and $\lVert U_0(t)u \rVert_s = \lVert u \rVert_s$. Also $U_0(t + t') = U_0(t)U_0(t')$, $U_0(0)u = u$, and for $u \in \mathbf{H}^s_{\mathrm{per}}$ the function with value $U_0(t)u$ at $t$ is continuous into $\mathbf{H}^s_{\mathrm{per}}$.
   - (ii) If $u \in \mathbf{H}^{s+2}_{\mathrm{per}}$, this function is differentiable in the norm of $\mathbf{H}^s_{\mathrm{per}}$, $i\tfrac{d}{dt}U_0(t)u = -\tfrac{1}{2}\mathsf{D}^2U_0(t)u$, and the derivative is continuous into $\mathbf{H}^s_{\mathrm{per}}$.
   - (iii) $U_0(t)\mathcal{T}_M = \mathcal{T}_M$ and $P_MU_0(t) = U_0(t)P_M$.
5. (**Error of the projection**) If $0 \le r \le s$ and $u \in \mathbf{H}^s_{\mathrm{per}}$, then $\lVert u - P_Mu \rVert_r \le (M + 1)^{-(s-r)}\lVert u \rVert_s$.
6. (**Interpolation**)
   - (i) Every $2\pi$-periodic function $g$ has exactly one $I_Mg$, and $\widehat{I_Mg}(\nu) = \frac{1}{N}\sum_{j=0}^{N-1}g(x_j)\exp(-i\nu x_j)$ for $|\nu| \le M$. If $p \in \mathcal{T}_M$, then $I_Mp = p$.
   - (ii) $\lVert I_Mg \rVert^2 = \frac{2\pi}{N}\sum_{j=0}^{N-1}|g(x_j)|^2$.
   - (iii) (**Aliasing**) If $s > \tfrac{1}{2}$, $u \in \mathbf{H}^s_{\mathrm{per}}$ and $|\nu| \le M$, then $\widehat{I_Mu}(\nu) = \sum_{l \in \mathbb{Z}}\widehat{u}(\nu + Nl)$.
   - (iv) If $s > \tfrac{1}{2}$, $0 \le r \le s$ and $u \in \mathbf{H}^s_{\mathrm{per}}$, then $\lVert u - I_Mu \rVert_r \le C_s(M + 1)^{-(s-r)}\lVert u \rVert_s$ with $C_s = \bigl( 1 + 2\sum_{l=1}^{\infty}l^{-2s} \bigr)^{1/2}$.
7. (**Geometrically decaying coefficients**) If $0 < \rho < 1$, $B \ge 0$ and $|\widehat{u}(\nu)| \le B\rho^{|\nu|}$ for all $\nu$, then $u$ lies in every $\mathbf{H}^s_{\mathrm{per}}$, and both $\lVert u - P_Mu \rVert$ and $\lVert u - I_Mu \rVert$ are at most $\sqrt{20\pi}\,B(1 - \rho)^{-3/2}\rho^{M+1}$.
:::

## 직관

악보에 적힌 화음을 생각해 봅시다. 소리 하나는 낮은 음부터 높은 음까지의 세기를 적은 목록으로 나타낼 수 있습니다. 부드러운 소리는 높은 음이 거의 없고, 날카로운 소리는 높은 음이 오래 남습니다. 주기함수의 푸리에 계수가 이 목록입니다. $\mathbf{H}^s_{\mathrm{per}}$는 높은 음의 세기가 얼마나 빨리 줄어드는지를 $s$라는 수로 잽니다.

컴퓨터는 목록을 끝까지 적을 수 없으므로 어디선가 자릅니다. $P_M$은 주파수 $M$까지만 남깁니다. 버린 것의 크기는 남은 높은 음의 크기이고, 매끄러운 함수일수록 작습니다. (5)가 그 말입니다.

실제로는 계수를 적분으로 구하지 않고 점 $N = 2M + 1$개에서 값을 재서 구합니다. 그런데 점에서만 보면 주파수 $\nu$인 파와 $\nu + N$인 파가 구별되지 않습니다. 영화에서 빠르게 도는 바퀴가 천천히 도는 것처럼 보이는 것과 같습니다. 그래서 높은 주파수의 계수가 없어지지 않고 낮은 주파수에 더해집니다. 이것이 (6)의 겹침입니다. 더해지는 것도 높은 주파수의 계수이므로, 매끄러운 함수에서는 자를 때와 같은 빠르기로 작아집니다.

이 공간을 [[free-schrodinger-equation|자유 슈뢰딩거 방정식]]과 함께 쓰는 까닭은 (4)입니다. 주파수 $\nu$인 파는 시간이 흐르면 크기가 그대로이고 위상만 $\tfrac{1}{2}\nu^2t$만큼 돕니다. 삼각다항식은 삼각다항식으로 남으므로, $\mathcal{T}_M$ 안에서는 자유 입자의 시간 변화를 오차 없이 계산할 수 있습니다. 값에서 계수로, 계수에서 값으로 옮기는 일은 빠른 푸리에 변환(FFT)으로 $N\ln N$에 비례하는 연산이면 됩니다.

## 증명

:::idea
$\mathbf{L}^2_{\mathrm{per}}$에서 $(2\pi)^{-1/2}Je_\nu$들이 정규직교 기저임을 보이면 나머지는 계수의 부등식이다. 곱은 계수의 합성곱이 되고, 보간은 $N$으로 나눈 나머지가 같은 주파수를 모으는 일이 된다.
:::

:::hint
$1 + \nu^2 \le 2(1 + \mu^2) + 2(1 + (\nu - \mu)^2)$이다. 두 항 가운데 큰 쪽으로 어림하라.
:::

:::hint
$|\nu| \le M$이고 $l \ne 0$이면 $|\nu + Nl| \ge |l|(M + 1)$이다.
:::

:::proof
**기저.** $v_\nu = (2\pi)^{-1/2}Je_\nu$라 하자. [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (4)에 의해 $\langle Je_\nu, Je_\mu \rangle = \int_0^{2\pi}\exp(i(\nu - \mu)x)\,dx$이고 이것은 $\nu = \mu$이면 $2\pi$, 아니면 $0$이다. 같은 항목의 (5)에 의해 $\varphi \in C_c^\infty((0, 2\pi); \mathbb{C})$인 $J\varphi$들은 조밀하다. 이런 $\varphi$를 $2\pi$-주기로 이은 함수는 적분가능한 $2\pi$-주기함수이므로 [[mean-square-convergence|평균제곱 수렴]]의 (1)에 의해 그 푸리에 급수의 부분합 $p$로 $\int_0^{2\pi}|\varphi - p|^2$을 얼마든지 작게 할 수 있다. 따라서 $v_\nu$들의 일차결합이 조밀하고, $\{v_\nu\}$는 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이다. 그 항목의 (1)의 (e), (2)에 의해
$$
\begin{aligned}
\lVert u \rVert^2 &= 2\pi\sum_\nu|\widehat{u}(\nu)|^2, \\
\langle u, v \rangle &= 2\pi\sum_\nu\widehat{u}(\nu)\overline{\widehat{v}(\nu)}
\end{aligned}
\qquad (*)
$$
이고, (3)에 의해 $\sum_\nu|c(\nu)|^2 < \infty$인 $c : \mathbb{Z} \to \mathbb{C}$마다 계수가 $c$인 $u$가 하나 있다.

**(1).** (i) $u$를 $\nu$에서의 값이 $(2\pi)^{1/2}(1 + \nu^2)^{s/2}\widehat{u}(\nu)$인 함수로 보내는 사상은 $\mathbf{H}^s_{\mathrm{per}}$에서 [[lp-space-on-a-set|ℓ² 공간]] $\ell^2(\mathbb{Z})$로 가는 선형사상이고 내적을 보존한다. $c \in \ell^2(\mathbb{Z})$이면 $(2\pi)^{-1/2}(1 + \nu^2)^{-s/2}c(\nu)$도 제곱의 합이 유한하므로 전사이다. [[hilbert-space|힐베르트 공간]]의 (4)와 (8)에 의해 $\mathbf{H}^s_{\mathrm{per}}$는 힐베르트 공간이다. $s = 0$이면 $(*)$이고, $1 + \nu^2 \ge 1$이므로 $r \le s$일 때의 말이 나온다. $\lVert u - P_Mu \rVert_s^2 = 2\pi\sum_{|\nu| > M}(1 + \nu^2)^s|\widehat{u}(\nu)|^2$은 수렴하는 합의 꼬리이므로 $0$으로 간다.
(ii) $(1 + \nu^2)^{s+1} = (1 + \nu^2)^s + (1 + \nu^2)^s\nu^2$에서 존재와 등식이 나온다. 둘째 말은 $(*)$와 $i\nu\,\widehat{u}(\nu)\overline{\widehat{v}(\nu)} = -\widehat{u}(\nu)\overline{i\nu\,\widehat{v}(\nu)}$에서 나온다.
(iii) [[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 (2)에 의해 $\widehat{f^{(j)}}(\nu) = (i\nu)^j\hat{f}(\nu)$이고, [[parseval-theorem|파스발 정리]]와 $(*)$에 의해 그 제곱의 합은 유한하다. $j = 0, \dots, m$에서 더하면 $\sum_\nu(1 + \nu^2)^m|\hat{f}(\nu)|^2 < \infty$이다.

**(2).** $s > \tfrac{1}{2}$이면 $(1 + \nu^2)^{-s} \le |\nu|^{-2s}$($\nu \ne 0$)이므로 [[p-series|p-급수]]와 견주어 $c_s$는 유한하다. [[lp-space-on-a-set|횔더 부등식]]에 의해
$$
\begin{aligned}
&\sum_\nu|\widehat{u}(\nu)| \\
&= \sum_\nu(1 + \nu^2)^{-s/2}(1 + \nu^2)^{s/2}|\widehat{u}(\nu)| \\
&\le \sqrt{2\pi}\,c_s \cdot \frac{\lVert u \rVert_s}{\sqrt{2\pi}}
\end{aligned}
$$
이다. 모든 $x$에서 $|f(x) - P_Mu(x)| \le \sum_{|\nu| > M}|\widehat{u}(\nu)|$이므로 $P_Mu$는 $f$로 고르게 수렴하고 $f$는 [[uniform-limit-of-continuous-maps|연속]]이다. 그러면 $\lVert Jf - P_Mu \rVert \to 0$이고 (1)의 (i)에서 $\lVert u - P_Mu \rVert \to 0$이므로 $u = Jf$이다. 연속함수 $g$도 $u = Jg$이면 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (4)에 의해 $(0, 2\pi)$에서 $f = g$이고, 연속이고 주기적이므로 모든 곳에서 같다.

**(3).** (i) (2)에 의해 $\sum_{\mu,\lambda}|\widehat{f}(\mu)||\widehat{g}(\lambda)| < \infty$이다. [[absolutely-summable-scalar-function|절대합가능한 함수의 합을 나누어 모으면]] $fg = \sum_\nu w(\nu)e_\nu$, $w(\nu) = \sum_\mu\widehat{f}(\mu)\widehat{g}(\nu - \mu)$이고 $\sum_\nu|w(\nu)| < \infty$이다. 고르게 수렴하는 이 급수에 $e_{-\nu}$를 곱해 적분하면 $\widehat{fg}(\nu) = w(\nu)$이다. $\lambda = \nu - \mu$이면
$$
\begin{aligned}
1 + \nu^2 &\le 2(1 + \mu^2) + 2(1 + \lambda^2) \\
&\le 4\max(1 + \mu^2, 1 + \lambda^2)
\end{aligned}
$$
이므로 $(1 + \nu^2)^{s/2} \le 2^s\bigl( (1 + \mu^2)^{s/2} + (1 + \lambda^2)^{s/2} \bigr)$이다. $a(\mu) = (1 + \mu^2)^{s/2}|\widehat{f}(\mu)|$, $b(\lambda) = |\widehat{g}(\lambda)|$로 두면, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
&\sum_\nu\Bigl( \sum_\lambda b(\lambda)a(\nu - \lambda) \Bigr)^2 \\
&\le \sum_\nu\Bigl( \sum_\lambda b(\lambda) \Bigr)\sum_\lambda b(\lambda)a(\nu - \lambda)^2 \\
&= \Bigl( \sum_\lambda b(\lambda) \Bigr)^2\sum_\nu a(\nu)^2
\end{aligned}
$$
이고 그 제곱근은 (2)에 의해 $c_s\lVert g \rVert_s\lVert f \rVert_s/\sqrt{2\pi}$ 이하이다. $f$와 $g$의 역할을 바꾼 항도 같은 크기이므로 $\lVert fg \rVert_s \le 2^s \cdot 2c_s\lVert f \rVert_s\lVert g \rVert_s$이다. $\widehat{\overline{f}}(\nu) = \overline{\widehat{f}(-\nu)}$이므로 켤레의 노름은 같다.
(ii) $m = 1$인 경우의 곱의 미분부터 보인다. $p$가 삼각다항식이면 $ap$는 연속미분가능하고 (1)의 (iii)에 의해 $\mathsf{D}(\mathsf{M}_ap) = \mathsf{M}_ap' + \mathsf{M}_{a'}p$이다. $u \in \mathbf{H}^1_{\mathrm{per}}$에 대하여 $p = P_Mu$로 두고 $M \to \infty$로 보내면 $\mathsf{M}_aP_Mu \to \mathsf{M}_au$이고 오른쪽은 $\mathsf{M}_a\mathsf{D}u + \mathsf{M}_{a'}u$로 수렴한다. 계수마다 극한을 잡으면 이 원소의 $\nu$번째 계수는 $i\nu\,\widehat{\mathsf{M}_au}(\nu)$이다. 그 제곱의 합이 유한하므로 $\mathsf{M}_au \in \mathbf{H}^1_{\mathrm{per}}$이고 등식이 성립한다.
어림은 $m$에 대한 귀납으로 보인다. $K_m(a) = \sum_j\binom{m}{j}A_j$라 하고, $K_m(a')$은 $A_j$를 $A_{j+1}$로 바꾼 것이라 하자. $m = 0$이면 같은 항목의 (7)이다. $m - 1$에서 참이면 $\mathsf{M}_au$, $\mathsf{M}_a\mathsf{D}u$, $\mathsf{M}_{a'}u$는 $\mathbf{H}^{m-1}_{\mathrm{per}}$에 들고, (1)의 (ii)와 삼각부등식에 의해
$$
\begin{aligned}
&\lVert \mathsf{M}_au \rVert_m \\
&= \bigl( \lVert \mathsf{M}_au \rVert_{m-1}^2 \\
&\qquad + \lVert \mathsf{D}(\mathsf{M}_au) \rVert_{m-1}^2 \bigr)^{1/2} \\
&\le \bigl( \lVert \mathsf{M}_au \rVert_{m-1}^2 \\
&\qquad + \lVert \mathsf{M}_a\mathsf{D}u \rVert_{m-1}^2 \bigr)^{1/2} \\
&\quad + \lVert \mathsf{M}_{a'}u \rVert_{m-1} \\
&\le K_{m-1}(a)\lVert u \rVert_m \\
&\quad + K_{m-1}(a')\lVert u \rVert_{m-1}
\end{aligned}
$$
이다. $\binom{m-1}{j} + \binom{m-1}{j-1} = \binom{m}{j}$이므로 $K_{m-1}(a) + K_{m-1}(a') = K_m(a)$이다.

**(4).** (i) 곱하는 수의 절댓값이 $1$이므로 노름이 보존되고, 지수법칙에서 $U_0(t + t') = U_0(t)U_0(t')$이다. 역은 $U_0(-t)$이다. 연속은 다음과 같다. $\varepsilon > 0$에 대하여 $2\pi\sum_{|\nu| > M}(1 + \nu^2)^s|\widehat{u}(\nu)|^2 < \varepsilon$인 $M$을 잡으면
$$
\begin{aligned}
&\lVert U_0(t)u - U_0(t')u \rVert_s^2 \le 4\varepsilon \\
&+ 2\pi\sum_{|\nu| \le M}(1 + \nu^2)^s|\widehat{u}(\nu)|^2 \\
&\qquad \cdot \bigl| \exp(-\tfrac{i}{2}\nu^2t) - \exp(-\tfrac{i}{2}\nu^2t') \bigr|^2
\end{aligned}
$$
이고 유한합은 $t' \to t$일 때 $0$으로 간다.
(ii) 실수 $b$와 $\tau \ne 0$에서 $|\exp(-ib\tau) - 1| \le |b\tau|$이므로
$$
\Bigl| \frac{\exp(-ib\tau) - 1}{\tau} + ib \Bigr| \le 2|b|
$$
이다. $b = \tfrac{1}{2}\nu^2$일 때 오른쪽은 $\nu^2$이고 $\sum_\nu(1 + \nu^2)^s\nu^4|\widehat{u}(\nu)|^2 \le \lVert u \rVert_{s+2}^2/(2\pi)$이므로, (i)처럼 꼬리와 유한합으로 나누면 차분 몫이 계수가 $-\tfrac{i}{2}\nu^2\exp(-\tfrac{i}{2}\nu^2t)\widehat{u}(\nu)$인 원소, 곧 $\tfrac{i}{2}\mathsf{D}^2U_0(t)u = \tfrac{i}{2}U_0(t)\mathsf{D}^2u$로 수렴한다. 이것은 $\mathsf{D}^2u \in \mathbf{H}^s_{\mathrm{per}}$와 (i)에 의해 연속이다.
(iii) 계수가 $0$인 곳이 그대로 $0$이다.

**(5).** $|\nu| \ge M + 1$이면 $1 + \nu^2 \ge (M + 1)^2$이므로 $(1 + \nu^2)^r \le (M + 1)^{-2(s-r)}(1 + \nu^2)^s$이다. $|\nu| > M$에서 더한다.

**(6).** $A_N$은 [[trapezoidal-rule-for-periodic-functions|주기함수의 사다리꼴 공식]]의 평균이고, 그 (2)의 (i)에 의해 $A_N(e_n)$은 $N \mid n$이면 $1$, 아니면 $0$이다.
(i) $p = \sum_{|\mu| \le M}a_\mu e_\mu$가 모든 $x_j$에서 $g$와 같으면 $|\mu - \nu| \le 2M < N$이므로 $a_\nu = A_N(pe_{-\nu}) = A_N(ge_{-\nu})$이다. 따라서 $p$는 많아야 하나이고 계수는 진술의 식이다. 거꾸로 이 식으로 $a_\nu$를 정하면
$$
\begin{aligned}
&\sum_{|\nu| \le M}a_\nu e_\nu(x_l) \\
&= \frac{1}{N}\sum_{j=0}^{N-1}g(x_j) \\
&\qquad \cdot \sum_{|\nu| \le M}\exp(i\nu(x_l - x_j)) \\
&= g(x_l)
\end{aligned}
$$
이다. 안쪽 합은 공비가 $\exp(2\pi i(l - j)/N)$인 등비수열 $N$개의 합이어서 $l = j$이면 $N$, 아니면 $0$이기 때문이다. $p \in \mathcal{T}_M$이면 하나뿐이라는 것에서 $I_Mp = p$이다.
(ii) $p = I_Mg$이면 $|p|^2 = p\overline{p}$는 차수가 $2M = N - 1$ 이하인 삼각다항식이므로, 같은 항목의 (2)의 (ii)에 의해 $\tfrac{1}{2\pi}\int_0^{2\pi}|p|^2 = A_N(|p|^2) = A_N(|g|^2)$이다.
(iii) $a_\nu = A_N(ue_{-\nu}) = \sum_\mu\widehat{u}(\mu)A_N(e_{\mu-\nu})$이고, 남는 것은 $\mu = \nu + Nl$인 항이다.
(iv) $|\nu| \le M$이고 $l \ne 0$이면
$$
\begin{aligned}
|\nu + Nl| &\ge (2M + 1)|l| - M \\
&= |l| + M(2|l| - 1) \\
&\ge |l|(M + 1)
\end{aligned}
$$
이다. $E_\nu = \sum_{l \ne 0}\widehat{u}(\nu + Nl)$라 하면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
|E_\nu|^2 &\le 2\sum_{l=1}^{\infty}l^{-2s}(M + 1)^{-2s} \\
&\ \cdot \sum_{l \ne 0}(1 + (\nu + Nl)^2)^s \\
&\qquad \cdot |\widehat{u}(\nu + Nl)|^2
\end{aligned}
$$
이다. $|\nu| \le M$, $l \ne 0$일 때 $\nu + Nl$은 $|\mu| > M$인 정수 $\mu$를 한 번씩 지난다. $|\nu| \le M$에서 $(1 + \nu^2)^r \le (M + 1)^{2r}$이므로 $\lVert P_Mu - I_Mu \rVert_r^2 \le (C_s^2 - 1)(M + 1)^{-2(s-r)}\lVert u \rVert_s^2$이다. $u - P_Mu$와 $P_Mu - I_Mu$는 겹치는 주파수가 없으므로 $\lVert u - I_Mu \rVert_r^2$은 (5)의 제곱과 이것의 합 이하이다.

**(7).** $\nu$의 거듭제곱에 $\rho^{2|\nu|}$을 곱한 합은 유한하므로 모든 $\mathbf{H}^s_{\mathrm{per}}$에 든다. $\lVert u - P_Mu \rVert^2 \le 2\pi \cdot 2B^2\rho^{2(M+1)}/(1 - \rho^2)$이다. $|\nu| \le M$이면
$$
\begin{aligned}
|E_\nu| &\le B\sum_{l=1}^{\infty}(\rho^{Nl+\nu} + \rho^{Nl-\nu}) \\
&\le \frac{B\rho^N}{1 - \rho}(\rho^\nu + \rho^{-\nu})
\end{aligned}
$$
이고 $\sum_{|\nu| \le M}(\rho^\nu + \rho^{-\nu})^2 \le 4\sum_{|\nu| \le M}\rho^{2\nu} \le 8\rho^{-2M}/(1 - \rho^2)$이다. $2N - 2M = 2(M + 1)$이므로
$$
\begin{aligned}
&\lVert u - I_Mu \rVert^2 \\
&\le \frac{2\pi B^2\rho^{2(M+1)}}{1 - \rho^2} \\
&\quad \cdot \Bigl( 2 + \frac{8}{(1 - \rho)^2} \Bigr) \\
&\le \frac{20\pi B^2\rho^{2(M+1)}}{(1 - \rho)^3}
\end{aligned}
$$
이다. 마지막에는 $1 - \rho^2 \ge 1 - \rho$와 $2 \le 2(1 - \rho)^{-2}$을 썼다. $\lVert u - P_Mu \rVert$는 $\lVert u - I_Mu \rVert$ 이하이다.
:::

## 예시와 반례

:::example[계수가 반씩 줄어드는 함수]
$$
f(x) = \frac{3/4}{5/4 - \cos x}
$$
의 계수는 $\hat{f}(\nu) = 2^{-|\nu|}$입니다. 오차는 다음과 같습니다. 보간의 오차는 (6)의 (iii)으로 셈했습니다.

| $M$ | $\lVert f - P_Mf \rVert$ | $\lVert f - I_Mf \rVert$ | (7)의 상한 |
|---|---|---|---|
| $4$ | $1.28 \times 10^{-1}$ | $1.82 \times 10^{-1}$ | $7.01 \times 10^{-1}$ |
| $8$ | $8.00 \times 10^{-3}$ | $1.13 \times 10^{-2}$ | $4.38 \times 10^{-2}$ |
| $16$ | $3.12 \times 10^{-5}$ | $4.42 \times 10^{-5}$ | $1.71 \times 10^{-4}$ |

$M$이 $4$ 늘 때마다 오차가 $16$분의 $1$이 됩니다. 점을 $9$개에서 $33$개로 늘렸을 뿐인데 오차는 약 $4000$분의 $1$입니다. 보간의 오차는 자르기의 오차의 약 $\sqrt{2}$배입니다. 버린 만큼이 다시 겹쳐 들어오기 때문입니다.
:::

:::example[모서리가 있는 함수]
$f(x) = |\sin x|$의 계수는 $\nu$가 짝수이면 $\tfrac{2}{\pi(1 - \nu^2)}$, 홀수이면 $0$입니다. $\sum_\nu(1 + \nu^2)^s|\hat{f}(\nu)|^2$은 정확히 $s < \tfrac{3}{2}$일 때 유한합니다. 그래서 (6)의 (iv)는 $\tfrac{3}{2}$보다 작은 모든 지수로 오차가 준다고 말합니다.

| $M$ | $\lVert f - P_Mf \rVert$ | $\lVert f - I_Mf \rVert$ |
|---|---|---|
| $8$ | $3.40 \times 10^{-2}$ | $6.07 \times 10^{-2}$ |
| $16$ | $1.31 \times 10^{-2}$ | $2.32 \times 10^{-2}$ |
| $32$ | $4.86 \times 10^{-3}$ | $8.56 \times 10^{-3}$ |
| $64$ | $1.76 \times 10^{-3}$ | $3.09 \times 10^{-3}$ |

마지막 줄의 비는 $2.76$과 $2.77$이고 $2^{3/2} \approx 2.83$에 가깝습니다. 오차 $10^{-5}$을 얻으려면 앞의 함수에서는 $M = 20$이면 되지만 여기서는 $M$이 수천이어야 합니다.
:::

:::example[높은 파가 낮은 파로 보이는 것]
$M = 4$, $N = 9$이고 $g(x) = \cos(7x)$라 합시다. $7 - 9 = -2$, $-7 + 9 = 2$이므로 (6)의 (iii)에 의해 $I_4g(x) = \cos(2x)$입니다. 점 $x_j = 2\pi j/9$에서는 $\cos(7x_j) = \cos(2x_j)$입니다. 점 아홉 개의 값만 가지고는 두 함수를 가를 수 없습니다. 이때 $\lVert g - I_4g \rVert = \sqrt{2\pi}$이고 $\lVert g \rVert = \sqrt{\pi}$이므로 오차가 함수 자체보다 큽니다. $P_4g = 0$의 오차는 $\sqrt{\pi}$입니다.
:::

:::counterexample[매끄러움이 꼭 반인 경우]
$\widehat{u}(\nu) = \dfrac{1}{\nu\ln\nu}$($\nu \ge 2$), 나머지에서 $0$이라 합시다. $\sum_\nu(1 + \nu^2)^{1/2}|\widehat{u}(\nu)|^2$의 항은 $\tfrac{2}{\nu(\ln\nu)^2}$ 이하이므로 $u \in \mathbf{H}^{1/2}_{\mathrm{per}}$입니다. 그러나 $\sum_\nu|\widehat{u}(\nu)| = \infty$입니다. 계수가 모두 $0$ 이상이므로 $P_Mu(0) = \sum_{\nu=2}^{M}\tfrac{1}{\nu\ln\nu}$은 한없이 커집니다. (2)는 $s = \tfrac{1}{2}$까지 늘릴 수 없습니다. $u = Jf$인 연속 $2\pi$-주기함수 $f$가 있다면 [[fejer-theorem|페예르 정리]]에 의해 $P_0u(0), P_1u(0), \dots$의 산술평균은 $f(0)$으로 수렴합니다. 그런데 한없이 커지는 수들의 산술평균도 한없이 커지므로 그런 $f$는 없습니다.
:::

## 확인 질문

:::check[점에서 잰 값만으로 정한 이산 제곱합이 보존되면, 삼각다항식의 노름도 보존되는가?]
그렇습니다. $p \in \mathcal{T}_M$이면 (6)의 (ii)에 의해 $\lVert p \rVert^2$은 점에서의 $|p(x_j)|^2$의 합에 $\tfrac{2\pi}{N}$을 곱한 것과 정확히 같습니다. 그래서 점마다 절댓값이 $1$인 수를 곱하고 다시 보간해도 노름이 변하지 않습니다.
:::

:::check[두 함수 $f, g \in \mathcal{T}_M$의 곱을 점에서 계산해 보간하면 $P_M(fg)$와 같은가?]
대개 다릅니다. $fg$의 차수는 $2M$까지 갈 수 있고, $M$을 넘는 주파수는 (6)의 (iii)에 의해 낮은 주파수에 겹쳐 더해집니다. $M = 1$, $f = g = e_1$이면 $fg = e_2$이고 $P_1(fg) = 0$인데, $N = 3$이므로 $I_1(fg) = e_{-1}$입니다.
:::
