---
title: 열방정식의 θ-방법
title_en: The Theta Scheme for the Heat Equation
aliases: [θ-방법, 세타 방법, 가중 음함수 차분법, 크랭크–니컬슨 차분법의 안정성, theta scheme, theta method, weighted implicit scheme, amplification factor]
kind: theorem
field: numerical-analysis
msc: ["65M06", "65M12"]
level: grad
summary: "자리의 이계 차분을 앞 시각과 새 시각에서 1 − θ 와 θ 의 무게로 섞으면 양함수, 음함수, 크랭크–니컬슨 차분법이 한 식이 된다. 최댓값으로 재는 안정성은 2r(1 − θ) ≤ 1 에서, 제곱합으로 재는 안정성은 2r(1 − 2θ) ≤ 1 에서 성립함을 증명하고, 한 점에만 값이 있는 초깃값에서 음수가 나오는 정확한 식을 구한다."
requires: [explicit-scheme-for-the-heat-equation, implicit-scheme-for-the-heat-equation, iterative-methods-examples, strictly-diagonally-dominant-matrix, invertible-matrix, consequences-of-spectral-theorem, orthonormal-basis, norm-in-inner-product-space, standard-inner-product, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, maximum-of-finite-set, mathematical-induction, power-of-a-real-number, square-root-exists, finite-sum-of-reals, limit-of-sequence, limits-of-exponential-logarithm-and-powers]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "3.2.4절 pp.270–271; 3.2.5절 Fig. 3.6–3.7, pp.272–274; 3.3.4–3.3.6절 식 (3.54), (3.57), (3.59), (3.61), pp.280–283; 3.3.10절 pp.288–289"
    checked: original
    note: "3.2.4절은 θ 의 무게로 세 방법을 묶은 식을 적고 세 값 0, 1, 1/2 을 짚는다. 출처의 F 가 이 항목의 r 이다. 3.3.4–3.3.6절은 θ = 0, 1, 1/2 에서 파 하나에 곱해지는 수를 구하고 그 크기로 안정성을 말한다. 3.2.5절은 끊긴 초깃값에서 시작한 크랭크–니컬슨 차분법의 F = 3, 10 인 계산에 진동이 보이는 것을 그림으로 보이고, 3.3.10절이 그 까닭을 가장 짧은 파에 곱해지는 수의 부호로 설명한다. 일반 θ 에서 최댓값으로 재는 안정성의 조건과 증명, (5)의 식은 이 사이트에서 썼다."
  - ref: dionne-numerical-analysis
    loc: "Stability Analysis with Fourier Transforms (von Neumann's Method), finite_diff.tex:2320–2338, 2456–2475; Crank-Nicolson Scheme, finite_diff.tex:3881–3942; 양함수 차분법의 안정성 명제, finite_diff.tex:3354–3417"
    checked: original
    note: "θ = 0 과 θ = 1/2 에서 곱하는 수를 구하고, 뒤의 것은 삼중대각행렬의 고윳값으로 격자비의 제한이 없는 안정성을 보인다. (3)은 같은 고윳값의 논법을 모든 θ 에서 쓴 것이다. 출처는 θ = 0 에서 격자비가 1/2 이하이면 최댓값으로 재어 안정하다는 것도 증명하며, 이것은 (2)의 (i)의 θ = 0 인 경우이다."
  - ref: jakobsen-introduction-to-pdes
    loc: "5.1 The finite difference method for the heat equation (pp.23–29), 5.2 The Crank-Nicholson scheme (pp.29–30)"
    checked: original
    note: "5.2절의 Q-scheme 이 이 항목의 θ-방법이다. 출처는 주기 조건에서 일반 Q 의 곱하는 수를 구하고, 1/2 이상인 Q 에서는 격자비의 제한이 없다는 것을 얻는다. 5.1절은 Q = 0 에서 끝값이 0 인 격자의 사인 성분으로 격자비가 1/2 이하라는 조건을 얻는다. (3)은 일반 θ 를 끝값이 0 인 격자에서 다룬 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J \ge 2$인 정수, 양수 $k$, 간격 $h = \pi/J$, 격자비 $r = k/h^2$, 격자점 $(x_j, t_m) = (jh, mk)$, $m_1$까지의 격자함수와 그 가장자리 값은 [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 것이다. $A$는 크기가 $J - 1$인 [[iterative-methods-examples|이산 라플라스 행렬]], $I$는 같은 크기의 단위행렬이고, $\mathbb{R}^{J-1}$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. $\theta$는 $0 \le \theta \le 1$인 실수이다.

$m_1$까지의 격자함수 $W$에 대하여 $\delta^2W_{j,m} = W_{j+1,m} - 2W_{j,m} + W_{j-1,m}$으로 쓰고, $1 \le j \le J - 1$, $0 \le m < m_1$에서
$$
\begin{aligned}
&(\mathsf{L}_\theta W)_{j,m} = \frac{W_{j,m+1} - W_{j,m}}{k} \\
&\quad - \frac{\theta\,\delta^2W_{j,m+1} + (1 - \theta)\,\delta^2W_{j,m}}{h^2}
\end{aligned}
$$
로 둔다.

**θ-방법.** $f : [0, \pi] \to \mathbb{R}$는 $f(0) = f(\pi) = 0$인 함수이고, $1 \le j \le J - 1$과 $0$ 이상인 정수 $m$마다 실수 $F_{j,m}$이 주어졌다고 하자. 실수 $W_{j,m}$($0 \le j \le J$, $m \ge 0$)이 $W_{j,0} = f(x_j)$, $W_{0,m+1} = W_{J,m+1} = 0$이고 $1 \le j \le J - 1$, $m \ge 0$에서
$$
(\mathsf{L}_\theta W)_{j,m} = F_{j,m}
$$
을 만족할 때, $W$를 $f$에서 시작하고 열원이 $F$인 **θ-방법**(theta scheme)의 값이라 한다. $F = 0$이면 열원을 말하지 않는다. $j$번째 성분이 $W_{j,m}$, $F_{j,m}$인 $\mathbb{R}^{J-1}$의 원소를 $W_{(m)}$, $F_{(m)}$으로 쓴다. 자연수 $\nu$에 대하여
$$
\begin{aligned}
s_\nu &= \Bigl( \sin\frac{\nu h}{2} \Bigr)^2, \\
\gamma_\nu &= \frac{1 - 4r(1 - \theta)s_\nu}{1 + 4r\theta s_\nu}
\end{aligned}
$$
로 두고 $\gamma_\nu$를 **증폭 인자**(amplification factor)라 한다.

다음이 성립한다.

1. (값은 정확히 하나) $I + \theta rA$는 [[invertible-matrix|가역]]이고, $f$와 $F$에 대한 θ-방법의 값은 정확히 하나 있다. 그것은
   $$
   \begin{aligned}
   &(I + \theta rA)W_{(m+1)} \\
   &\quad = \bigl( I - (1 - \theta)rA \bigr)W_{(m)} \\
   &\qquad + kF_{(m)}
   \end{aligned}
   $$
   으로 정해진다. $F = 0$일 때 $\theta = 0$이면 $W$는 양함수 차분법, $\theta = 1$이면 [[implicit-scheme-for-the-heat-equation|음함수 차분법]], $\theta = \tfrac{1}{2}$이면 그 항목의 (6)의 크랭크–니컬슨 차분법의 값이다.
2. (최댓값으로 재는 안정성) $W$가 $m_1$까지의 격자함수라 하자.
   - (i) $2r(1 - \theta) \le 1$이고, $0$ 이상인 실수 $\beta$, $G$가 모든 가장자리 값에서 $|W_{j,m}| \le \beta$, $1 \le j \le J - 1$과 $0 \le m < m_1$에서 $|(\mathsf{L}_\theta W)_{j,m}| \le G$를 만족하면, 모든 $j$, $m$에서 $|W_{j,m}| \le \beta + t_mG$이다.
   - (ii) $2r(1 - \theta) \le 1$이고 $\mathsf{L}_\theta W = 0$이며 모든 가장자리 값이 $\mu_1$ 이상 $\mu_2$ 이하이면, 모든 $j$, $m$에서 $\mu_1 \le W_{j,m} \le \mu_2$이다.
   - (iii) $J = 2$, $f(x_1) = 1$, $F = 0$이면 $W_{1,1} = \dfrac{1 - 2r(1 - \theta)}{1 + 2r\theta}$이다. 따라서 $2r(1 - \theta) > 1$이면 (ii)의 결론은 $J = 2$에서 성립하지 않는다.
3. (제곱합으로 재는 안정성)
   - (i) $\nu$가 자연수이고 $f(x) = \sin(\nu x)$, $F = 0$이면 모든 $j$, $m$에서 $W_{j,m} = \gamma_\nu^m\sin(\nu x_j)$이다.
   - (ii) $J$와 $k$를 정했을 때, $F = 0$인 모든 θ-방법의 값이 모든 $m$에서 $\lVert W_{(m+1)} \rVert \le \lVert W_{(m)} \rVert$를 만족하는 것은 정확히 $2r(1 - 2\theta)\bigl( \cos\tfrac{h}{2} \bigr)^2 \le 1$일 때이다.
   - (iii) $2r(1 - 2\theta) \le 1$이면 모든 $J \ge 2$와 모든 $f$, $F$에서
     $$
     \begin{aligned}
     \lVert W_{(m)} \rVert &\le \lVert W_{(0)} \rVert \\
     &\quad + k\sum_{l=0}^{m-1}\lVert F_{(l)} \rVert
     \end{aligned}
     $$
     이다($m = 0$이면 합은 $0$이다). $\theta \ge \tfrac{1}{2}$이면 이 가정은 $r$이 무엇이든 성립한다.
   - (iv) $r$과 $\theta$가 $2r(1 - 2\theta) > 1$을 만족하면 자연수 $J_0$이 있어, $J_0$ 이상인 모든 $J$에서 $|\gamma_{J-1}| > 1$이다. 이때 $k = rh^2$으로 두고 $f(x) = \sin((J - 1)x)$, $F = 0$인 θ-방법을 쓰면 $\lVert W_{(m)} \rVert = |\gamma_{J-1}|^m\lVert W_{(0)} \rVert$이고 이것은 $m$이 커질 때 유계가 아니다.
4. (부호와 큰 격자비) $1 \le \nu \le J - 1$이라 하자. $\gamma_\nu < 0$인 것은 정확히 $4r(1 - \theta)s_\nu > 1$일 때이다. $\theta > 0$이고 $J$, $\nu$, $\theta$를 정해 두면 $r$이 한없이 커질 때 $\gamma_\nu$는 $-\dfrac{1 - \theta}{\theta}$로 간다. 이 극한의 절댓값은 $\theta > \tfrac{1}{2}$이면 $1$보다 작고, $\theta = \tfrac{1}{2}$이면 $1$이며, $0 < \theta < \tfrac{1}{2}$이면 $1$보다 크다.
5. (한 점에만 값이 있는 초깃값) $J$가 짝수이고 $0 < \theta \le 1$, $F = 0$이며, $f(x_{J/2}) = 1$이고 $j \ne J/2$이면 $f(x_j) = 0$이라 하자.
   $$
   \begin{aligned}
   \sigma &= \sqrt{1 + 4\theta r}, \\
   \rho &= \frac{1 + 2\theta r - \sigma}{2\theta r}
   \end{aligned}
   $$
   로 두면 $0 < \rho < 1$이고
   $$
   \begin{aligned}
   &W_{J/2,1} \\
   &= \frac{1}{\theta}\Bigl( \frac{1 - \rho^J}{\sigma(1 + \rho^J)} - (1 - \theta) \Bigr)
   \end{aligned}
   $$
   이다. 특히 크랭크–니컬슨 차분법($\theta = \tfrac{1}{2}$)에서 $W_{J/2,1} < \dfrac{2}{\sqrt{1 + 2r}} - 1$이고, $r$을 정해 두고 짝수 $J$를 키우면 왼쪽은 오른쪽으로 수렴한다. 따라서 $r \ge \tfrac{3}{2}$이면 모든 짝수 $J$에서 $W_{J/2,1} < 0$이다.
:::

:::english
The integer $J \ge 2$, the positive number $k$, the spacing $h = \pi/J$, the mesh ratio $r = k/h^2$, the grid points $(x_j, t_m) = (jh, mk)$, and grid functions up to $m_1$ with their edge values are those of the entry on the explicit scheme. Let $A$ be the discrete Laplacian matrix of size $J - 1$ and $I$ the identity matrix of the same size; give $\mathbb{R}^{J-1}$ the standard inner product and its norm $\lVert \cdot \rVert$. Let $\theta$ be a real number with $0 \le \theta \le 1$.

For a grid function $W$ up to $m_1$ write $\delta^2W_{j,m} = W_{j+1,m} - 2W_{j,m} + W_{j-1,m}$, and for $1 \le j \le J - 1$, $0 \le m < m_1$ put
$$
\begin{aligned}
&(\mathsf{L}_\theta W)_{j,m} = \frac{W_{j,m+1} - W_{j,m}}{k} \\
&\quad - \frac{\theta\,\delta^2W_{j,m+1} + (1 - \theta)\,\delta^2W_{j,m}}{h^2}.
\end{aligned}
$$

**The theta scheme.** Let $f : [0, \pi] \to \mathbb{R}$ satisfy $f(0) = f(\pi) = 0$, and let real numbers $F_{j,m}$ be given for $1 \le j \le J - 1$ and integers $m \ge 0$. If real numbers $W_{j,m}$ ($0 \le j \le J$, $m \ge 0$) satisfy $W_{j,0} = f(x_j)$, $W_{0,m+1} = W_{J,m+1} = 0$ and
$$
(\mathsf{L}_\theta W)_{j,m} = F_{j,m}
$$
for $1 \le j \le J - 1$, $m \ge 0$, then $W$ is called the values of the **theta scheme** starting from $f$ with source $F$. If $F = 0$, the source is not mentioned. Write $W_{(m)}$, $F_{(m)}$ for the elements of $\mathbb{R}^{J-1}$ with $j$th components $W_{j,m}$, $F_{j,m}$. For a natural number $\nu$ put
$$
\begin{aligned}
s_\nu &= \Bigl( \sin\frac{\nu h}{2} \Bigr)^2, \\
\gamma_\nu &= \frac{1 - 4r(1 - \theta)s_\nu}{1 + 4r\theta s_\nu}
\end{aligned}
$$
and call $\gamma_\nu$ the **amplification factor**.

The following hold.

1. (Exactly one set of values) $I + \theta rA$ is invertible, and there is exactly one $W$ giving the values of the theta scheme for $f$ and $F$. It is determined by
   $$
   \begin{aligned}
   &(I + \theta rA)W_{(m+1)} \\
   &\quad = \bigl( I - (1 - \theta)rA \bigr)W_{(m)} \\
   &\qquad + kF_{(m)}.
   \end{aligned}
   $$
   When $F = 0$, $W$ gives the values of the explicit scheme if $\theta = 0$, of the implicit scheme if $\theta = 1$, and of the Crank–Nicolson scheme in (6) of the latter entry if $\theta = \tfrac{1}{2}$.
2. (Stability in the maximum norm) Let $W$ be a grid function up to $m_1$.
   - (i) If $2r(1 - \theta) \le 1$ and nonnegative numbers $\beta$, $G$ satisfy $|W_{j,m}| \le \beta$ for all edge values and $|(\mathsf{L}_\theta W)_{j,m}| \le G$ for $1 \le j \le J - 1$, $0 \le m < m_1$, then $|W_{j,m}| \le \beta + t_mG$ for all $j$, $m$.
   - (ii) If $2r(1 - \theta) \le 1$, $\mathsf{L}_\theta W = 0$, and all edge values are at least $\mu_1$ and at most $\mu_2$, then $\mu_1 \le W_{j,m} \le \mu_2$ for all $j$, $m$.
   - (iii) If $J = 2$, $f(x_1) = 1$ and $F = 0$, then $W_{1,1} = \dfrac{1 - 2r(1 - \theta)}{1 + 2r\theta}$. Hence if $2r(1 - \theta) > 1$, the conclusion of (ii) fails for $J = 2$.
3. (Stability in the sum of squares)
   - (i) If $\nu$ is a natural number, $f(x) = \sin(\nu x)$ and $F = 0$, then $W_{j,m} = \gamma_\nu^m\sin(\nu x_j)$ for all $j$, $m$.
   - (ii) For fixed $J$ and $k$, the values of every theta scheme with $F = 0$ satisfy $\lVert W_{(m+1)} \rVert \le \lVert W_{(m)} \rVert$ for all $m$ if and only if $2r(1 - 2\theta)\bigl( \cos\tfrac{h}{2} \bigr)^2 \le 1$.
   - (iii) If $2r(1 - 2\theta) \le 1$, then for all $J \ge 2$ and all $f$, $F$
     $$
     \begin{aligned}
     \lVert W_{(m)} \rVert &\le \lVert W_{(0)} \rVert \\
     &\quad + k\sum_{l=0}^{m-1}\lVert F_{(l)} \rVert
     \end{aligned}
     $$
     (the sum is $0$ if $m = 0$). If $\theta \ge \tfrac{1}{2}$, this assumption holds whatever $r$ is.
   - (iv) If $r$ and $\theta$ satisfy $2r(1 - 2\theta) > 1$, there is a natural number $J_0$ such that $|\gamma_{J-1}| > 1$ for all $J \ge J_0$. Then for the theta scheme with $k = rh^2$, $f(x) = \sin((J - 1)x)$ and $F = 0$ we have $\lVert W_{(m)} \rVert = |\gamma_{J-1}|^m\lVert W_{(0)} \rVert$, which is unbounded as $m$ grows.
4. (Sign, and large mesh ratios) Let $1 \le \nu \le J - 1$. Then $\gamma_\nu < 0$ if and only if $4r(1 - \theta)s_\nu > 1$. If $\theta > 0$ and $J$, $\nu$, $\theta$ are fixed, then $\gamma_\nu$ tends to $-\dfrac{1 - \theta}{\theta}$ as $r$ grows without bound. The absolute value of this limit is less than $1$ if $\theta > \tfrac{1}{2}$, equal to $1$ if $\theta = \tfrac{1}{2}$, and greater than $1$ if $0 < \theta < \tfrac{1}{2}$.
5. (Initial values concentrated at one point) Let $J$ be even, $0 < \theta \le 1$, $F = 0$, $f(x_{J/2}) = 1$, and $f(x_j) = 0$ for $j \ne J/2$. Put
   $$
   \begin{aligned}
   \sigma &= \sqrt{1 + 4\theta r}, \\
   \rho &= \frac{1 + 2\theta r - \sigma}{2\theta r}.
   \end{aligned}
   $$
   Then $0 < \rho < 1$ and
   $$
   \begin{aligned}
   &W_{J/2,1} \\
   &= \frac{1}{\theta}\Bigl( \frac{1 - \rho^J}{\sigma(1 + \rho^J)} - (1 - \theta) \Bigr).
   \end{aligned}
   $$
   In particular, for the Crank–Nicolson scheme ($\theta = \tfrac{1}{2}$), $W_{J/2,1} < \dfrac{2}{\sqrt{1 + 2r}} - 1$, and for fixed $r$ the left side converges to the right side as the even number $J$ grows. Hence if $r \ge \tfrac{3}{2}$, then $W_{J/2,1} < 0$ for every even $J$.
:::

## 직관

[[explicit-scheme-for-the-heat-equation|양함수 차분법]]은 앞 시각의 굽은 정도를, [[implicit-scheme-for-the-heat-equation|음함수 차분법]]은 새 시각의 굽은 정도를 씁니다. θ-방법은 둘을 $1 - \theta$와 $\theta$의 무게로 섞습니다. 손잡이 하나를 $0$에서 $1$까지 돌리면 앞 강의의 세 방법을 차례로 지나갑니다.

"안정하다"는 말은 무엇으로 재는지에 따라 뜻이 다릅니다. (2)는 가장 큰 값을 봅니다. 새 값이 이웃한 값들의 가중평균이면 최댓값이 늘지 않습니다. 앞 시각의 자기 값에 걸리는 무게가 $1 - 2r(1 - \theta)$이므로, 이것이 $0$ 이상이라는 것이 조건입니다. (3)은 값의 제곱의 합을 봅니다. 이 값은 사인함수의 성분으로 나누어 잴 수 있고, 각 성분에는 걸음마다 $\gamma_\nu$가 곱해집니다. 모든 $\gamma_\nu$의 절댓값이 $1$ 이하이면 됩니다.

두 조건을 나란히 놓으면 최댓값 쪽이 더 까다롭습니다. 크랭크–니컬슨 차분법은 제곱합으로는 언제나 안정하지만 최댓값으로는 $r \le 1$일 때만 (2)의 보장을 받습니다. (5)는 그 틈에서 실제로 일어나는 일입니다. 한 점에만 $1$도의 열을 두고 한 걸음을 크게 가면 그 점의 온도가 영하로 내려갑니다. 제곱합은 줄었지만 부호가 틀렸습니다.

(4)는 걸음을 아주 크게 할 때의 차이를 말합니다. 음함수 차분법은 진동하는 성분을 한 걸음에 거의 지웁니다. 크랭크–니컬슨 차분법은 거의 그대로 두고 부호만 바꿉니다. 그래서 톱니 모양이 여러 걸음 남습니다.

:::figure{name="theta-scheme-for-the-heat-equation" alt="위는 θ가 2분의 1, r이 3일 때 ν가 1부터 9까지인 증폭 인자의 점들로, 모두 −1과 1 사이의 띠 안에 있고 큰 ν에서 음수이다. 아래는 가운데 점에만 1이 있는 초깃값에서 한 걸음 뒤의 값으로, 가운데가 음수이다."}
$J = 10$입니다. 위는 증폭 인자 $\gamma_\nu$와 참해의 $\exp(-\nu^2k)$이고, 색칠한 띠는 $-1$부터 $1$까지입니다. 아래는 가운데 점에만 $1$이 있는 초깃값에서 $m$걸음 뒤의 값이고, 네모는 음수, 세모는 그림 밖으로 나간 값입니다. $\theta = 0$에서 $r$을 키우면 점이 띠를 벗어나고 아래의 값이 톱니 모양으로 자랍니다. $\theta = \frac{1}{2}$이면 띠 안에 남지만 음수가 나올 수 있고, $\theta = 1$이면 모든 값이 $0$ 이상입니다.
:::

## 증명

:::idea
(2)는 새 시각의 값 가운데 절댓값이 가장 큰 자리의 식을 읽는다. (3)은 이산 라플라스 행렬의 고유벡터로 된 정규직교 기저에서 계산한다. (5)는 한 걸음의 행렬을 역행렬 하나와 단위행렬로 나누고, 그 역행렬의 한 열을 등비수열 두 개로 적는다.
:::

:::hint
(3)의 (ii)에서 $\gamma_\nu \le 1$은 언제나 성립한다. $\gamma_\nu \ge -1$을 $s_\nu$에 대한 부등식으로 풀어 보라.
:::

:::hint
(5)에서 $I - (1 - \theta)rA$를 $I + \theta rA$와 $I$의 일차결합으로 적어 보라.
:::

:::proof
$j$번째 식은 $W_{0,m} = W_{J,m} = 0$일 때 $-\delta^2W_{j,m} = (AW_{(m)})_j$임을 쓴다. $f(0) = f(\pi) = 0$이므로 θ-방법의 값에서는 모든 $m$에서 그렇다.

**(1).** 정의의 식에 $k$를 곱하면 진술의 행렬의 식이다. $\theta = 0$이면 $I + \theta rA = I$이다. $\theta > 0$이면 이 행렬의 대각성분은 $1 + 2\theta r$이고 각 행의 나머지 성분의 절댓값의 합은 $2\theta r$ 이하이므로 [[strictly-diagonally-dominant-matrix|강한 대각우세]]이고 그 항목의 (2)에 의해 가역이다. 따라서 $W_{(0)}$에서 시작해 $W_{(m+1)}$이 차례로 정확히 하나 정해진다. $\theta = 0$, $\theta = 1$, $F = 0$일 때의 식은 두 차분법의 정의의 식이고, $\theta = \tfrac{1}{2}$일 때의 식을 성분으로 적으면 [[implicit-scheme-for-the-heat-equation|열방정식의 음함수 차분법]]의 (6)의 식이다. 세 방법의 값은 모두 그 식과 처음 값으로 정해지므로 같다.

**(2).** $a = 2\theta r$, $b = 2r(1 - \theta)$로 두면 $\mathsf{L}_\theta W$의 정의에서 $1 \le j \le J - 1$, $0 \le m < m_1$일 때
$$
\begin{aligned}
&(1 + a)W_{j,m+1} \\
&= \tfrac{a}{2}(W_{j+1,m+1} + W_{j-1,m+1}) \\
&\quad + (1 - b)W_{j,m} \\
&\quad + \tfrac{b}{2}(W_{j+1,m} + W_{j-1,m}) \\
&\quad + k(\mathsf{L}_\theta W)_{j,m}
\end{aligned}
$$
이다. 이 식을 (가)라 하자. $b \le 1$이면 오른쪽의 무게 $\tfrac{a}{2}$, $1 - b$, $\tfrac{b}{2}$는 모두 $0$ 이상이다.

(i) $m$에 대한 귀납이다. $m = 0$이면 모두 가장자리 값이다. 어떤 $m < m_1$에서 모든 $j$에 대하여 $|W_{j,m}| \le \beta + t_mG$라 하고, $\mu$를 $0 \le j \le J$에 걸친 $|W_{j,m+1}|$의 [[maximum-of-finite-set|최댓값]]이라 하자. $\mu$가 $j = 0$이나 $j = J$에서의 값이면 $\mu \le \beta$이다. 그렇지 않으면 $\mu = |W_{j,m+1}|$인 안쪽의 $j$가 있고, (가)에 의해
$$
(1 + a)\mu \le a\mu + (\beta + t_mG) + kG
$$
이므로 $\mu \le \beta + t_{m+1}G$이다.

(ii) 역시 귀납이다. 모든 $j$에서 $\mu_1 \le W_{j,m} \le \mu_2$라 하고 $\mu$를 $W_{j,m+1}$ 가운데 가장 큰 수라 하자. 끝에서의 값이면 $\mu \le \mu_2$이고, 안쪽의 값이면 (가)에 의해 $(1 + a)\mu \le a\mu + \mu_2$이므로 $\mu \le \mu_2$이다. 가장 작은 수 $\mu'$이 끝에서의 값이면 $\mu' \ge \mu_1$이고, 안쪽의 값이면 $(1 + a)\mu' \ge a\mu' + \mu_1$이므로 $\mu' \ge \mu_1$이다.

(iii) $J = 2$이면 이웃의 값이 모두 $0$이므로 (가)는 $(1 + a)W_{1,1} = (1 - b)W_{1,0}$이다.

**(3).** (i) $w_j = \sin(\nu x_j)$로 두면 $w_0 = w_J = 0$이고, [[trigonometric-addition-formulas|덧셈정리]]의 (1)–(3)에 의해 $1 \le j \le J - 1$에서
$$
\begin{aligned}
&2w_j - w_{j+1} - w_{j-1} \\
&\quad = (2 - 2\cos\nu h)w_j = 4s_\nu w_j
\end{aligned}
$$
이다. 따라서 $\gamma_\nu^mw_j$는 (가)에서 $\mathsf{L}_\theta W = 0$인 식을 만족하고, $m = 0$에서 $f(x_j)$이다. (1)에 의해 이것이 $W_{j,m}$이다.

(ii) $1 \le \nu \le J - 1$일 때 $l$번째 성분이 $\sin(\nu lh)$인 벡터를 $w_\nu$라 하자. [[iterative-methods-examples|이산 라플라스 행렬과 반복법]]의 (1)에 의해 $A$는 대칭이고 $w_\nu$는 고윳값 $4s_\nu$에 속하는 고유벡터이며 이 $J - 1$개의 고윳값은 서로 다르다. [[consequences-of-spectral-theorem|스펙트럼 정리의 따름]]의 (2)의 (i)에 의해 $w_1, \dots, w_{J-1}$은 서로 직교하므로, $b_\nu = \lVert w_\nu \rVert^{-1}w_\nu$는 [[orthonormal-basis|정규직교 기저]]이다(그 항목의 (1)). $T = (I + \theta rA)^{-1}\bigl( I - (1 - \theta)rA \bigr)$로 두면 $Tb_\nu = \gamma_\nu b_\nu$이다. $x = \sum_{\nu=1}^{J-1} c_\nu b_\nu$이면 같은 항목의 (3)에 의해
$$
\begin{aligned}
\lVert Tx \rVert^2 &= \sum_{\nu=1}^{J-1} \gamma_\nu^2c_\nu^2, \\
\lVert x \rVert^2 &= \sum_{\nu=1}^{J-1} c_\nu^2
\end{aligned}
$$
이다. 이것을 (나)라 하자. 모든 $x$에서 $\lVert Tx \rVert \le \lVert x \rVert$인 것은 정확히 모든 $\nu$에서 $|\gamma_\nu| \le 1$일 때이다. $W_{(0)}$은 $\mathbb{R}^{J-1}$의 아무 원소나 될 수 있고 $F = 0$이면 $W_{(m+1)} = TW_{(m)}$이므로, 이것이 (ii)의 앞의 조건이다. $r > 0$, $s_\nu > 0$이므로 $\gamma_\nu < 1$이다. $\gamma_\nu \ge -1$은 $1 - 4r(1 - \theta)s_\nu \ge -1 - 4r\theta s_\nu$, 곧 $2r(1 - 2\theta)s_\nu \le 1$과 같다. $s_\nu$는 $\nu$에 대하여 커지고 $s_{J-1} = \bigl( \sin(\tfrac{\pi}{2} - \tfrac{h}{2}) \bigr)^2 = \bigl( \cos\tfrac{h}{2} \bigr)^2$이다. $1 - 2\theta \ge 0$이면 모든 $\nu$에서 이 부등식이 성립하는 것은 $\nu = J - 1$에서 성립하는 것과 같다. $1 - 2\theta < 0$이면 왼쪽이 음수여서 양쪽 조건이 모두 성립한다.

(iii) $\bigl( \cos\tfrac{h}{2} \bigr)^2 \le 1$이므로 $2r(1 - 2\theta) \le 1$이면 (ii)의 조건이 모든 $J$에서 성립한다($1 - 2\theta \le 0$이면 왼쪽이 $0$ 이하이다). 따라서 $\lVert Tx \rVert \le \lVert x \rVert$이다. 또 $(I + \theta rA)^{-1}b_\nu = (1 + 4\theta rs_\nu)^{-1}b_\nu$이고 $0 < (1 + 4\theta rs_\nu)^{-1} \le 1$이므로 (나)와 같은 계산으로 $\lVert (I + \theta rA)^{-1}x \rVert \le \lVert x \rVert$이다. (1)의 식에서
$$
\lVert W_{(m+1)} \rVert \le \lVert W_{(m)} \rVert + k\lVert F_{(m)} \rVert
$$
이고, $m$에 대한 귀납으로 결론을 얻는다.

(iv) $\eta = 2r(1 - 2\theta) > 1$이라 하자. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (3)에 의해 $\bigl( \cos\tfrac{h}{2} \bigr)^2 = 1 - \bigl( \sin\tfrac{h}{2} \bigr)^2 \ge 1 - \tfrac{\pi^2}{4J^2}$이므로, $\tfrac{\pi^2}{4J^2} < 1 - \tfrac{1}{\eta}$이면 $\eta\bigl( \cos\tfrac{h}{2} \bigr)^2 > 1$이고 (ii)의 계산에서 $\gamma_{J-1} < -1$이다. 충분히 큰 모든 $J$가 이 조건을 만족한다. 노름의 식은 (i)이다. $w_{J-1} \ne 0$이고 $|\gamma_{J-1}| > 1$이므로 [[limits-of-exponential-logarithm-and-powers|거듭제곱]] $|\gamma_{J-1}|^m = \exp(m\ln|\gamma_{J-1}|)$은 유계가 아니다.

**(4).** $\gamma_\nu$의 분모는 양수이므로 부호는 분자의 부호이다. $s_\nu > 0$이므로 $r > 0$에서
$$
\gamma_\nu = \frac{\tfrac{1}{r} - 4(1 - \theta)s_\nu}{\tfrac{1}{r} + 4\theta s_\nu}
$$
이고, $r$이 커질 때 $-\tfrac{1 - \theta}{\theta}$로 간다. $\tfrac{1 - \theta}{\theta} < 1$은 $\theta > \tfrac{1}{2}$과, $\tfrac{1 - \theta}{\theta} = 1$은 $\theta = \tfrac{1}{2}$과 같다.

**(5).** $a = 2\theta r > 0$으로 두면 $\sigma^2 = 1 + 2a$이고 $(1 + a)^2 - \sigma^2 = a^2 > 0$이다. 따라서 $1 < \sigma < 1 + a$이고 $0 < \rho < 1$이며,
$$
\begin{aligned}
a\rho &= 1 + a - \sigma, \\
\frac{a}{\rho} &= 1 + a + \sigma
\end{aligned}
$$
이다. 두 식을 더하면 $\tfrac{a}{2}\bigl( \rho + \tfrac{1}{\rho} \bigr) = 1 + a$이다.

$N = J/2$이고 $e \in \mathbb{R}^{J-1}$은 $N$번째 성분이 $1$이고 나머지가 $0$인 벡터라 하자. $W_{(0)} = e$이다. $0 \le j \le J$에서 $d = |N - j|$로 쓰고
$$
y_j = \frac{\rho^d - \rho^{J-d}}{\sigma(1 + \rho^J)}
$$
으로 두자. $j = 0$, $J$이면 $d = N = J - d$이므로 $y_j = 0$이다. $1 \le j \le J - 1$이고 $j \ne N$이면 두 이웃에서의 $d$의 값은 $d + 1$과 $d - 1$이다. $\rho^d$와 $\rho^{J-d}$은 모두 이웃의 합이 자기의 $\rho + \tfrac{1}{\rho}$배이므로 $(1 + a)y_j - \tfrac{a}{2}(y_{j+1} + y_{j-1}) = 0$이다. $j = N$이면
$$
\begin{aligned}
&\sigma(1 + \rho^J)\bigl( (1 + a)y_N \\
&\qquad - \tfrac{a}{2}(y_{N+1} + y_{N-1}) \bigr) \\
&= (1 + a)(1 - \rho^J) - a(\rho - \rho^{J-1}) \\
&= (1 + a - a\rho) \\
&\qquad - \rho^J\Bigl( 1 + a - \frac{a}{\rho} \Bigr) \\
&= \sigma + \sigma\rho^J
\end{aligned}
$$
이다. 곧 $(I + \theta rA)^{-1}e$의 $j$번째 성분은 $y_j$이다.

$I - (1 - \theta)rA = \tfrac{1}{\theta}I - \tfrac{1 - \theta}{\theta}(I + \theta rA)$이므로
$$
W_{(1)} = \frac{1}{\theta}(I + \theta rA)^{-1}e - \frac{1 - \theta}{\theta}e
$$
이고, $N$번째 성분은 진술의 식이다. $\theta = \tfrac{1}{2}$이면 $\sigma = \sqrt{1 + 2r}$이고, $0 < \tfrac{1 - \rho^J}{1 + \rho^J} < 1$이며 $J$가 커질 때 이것은 $1$로 간다($\rho^J = \exp(-J\ln\tfrac{1}{\rho})$이므로 [[limits-of-exponential-logarithm-and-powers|지수함수의 극한]]의 (6)이다). $r \ge \tfrac{3}{2}$이면 $\sqrt{1 + 2r} \ge 2$이다.
:::

## 예시와 반례

:::example[세 성분에 곱해지는 수]
$J = 10$, $r = 1$이면 $k = h^2 \approx 0.0987$입니다. 한 걸음에 곱해지는 수를 참해의 $\exp(-\nu^2k)$와 견줍니다.

| $\nu$ | 참해 | $\theta = 0$ | $\theta = \tfrac{1}{2}$ | $\theta = 1$ |
|---|---|---|---|---|
| $1$ | $0.9060$ | $0.9021$ | $0.9067$ | $0.9108$ |
| $5$ | $0.0848$ | $-1$ | $0$ | $0.3333$ |
| $9$ | $0.0003$ | $-2.9021$ | $-0.3223$ | $0.2040$ |

$\nu = 1$에서는 세 방법이 모두 참해에 가깝습니다. 차이는 격자가 겨우 나타내는 빠른 성분에서 납니다. 참해에서는 거의 사라지는 성분이 $\theta = 0$에서는 걸음마다 세 배 가까이 커집니다.
:::

:::example[한 점의 열에서 시작한 여러 걸음]
$J = 40$이고 가운데 점에만 값 $1$이 있을 때, 가운데 점의 값을 차례로 적습니다.

| $r$, 방법 | $1$걸음 | $2$걸음 | $3$걸음 | $4$걸음 |
|---|---|---|---|---|
| $3$, $\theta = \tfrac{1}{2}$ | $-0.2441$ | $0.3521$ | $-0.0589$ | $0.1802$ |
| $3$, $\theta = 1$ | $0.2774$ | $0.1493$ | $0.1100$ | $0.0910$ |
| $10$, $\theta = \tfrac{1}{2}$ | $-0.5636$ | $0.5843$ | $-0.3854$ | $0.4137$ |
| $10$, $\theta = 1$ | $0.1562$ | $0.0800$ | $0.0595$ | $0.0495$ |

첫 열의 크랭크–니컬슨의 값은 (5)의 극한 $\tfrac{2}{\sqrt{7}} - 1 \approx -0.2441$, $\tfrac{2}{\sqrt{21}} - 1 \approx -0.5636$과 네 자리까지 같습니다. 표의 범위에서 음함수 차분법의 값은 양수이고 걸음마다 줄어듭니다.
:::

:::counterexample[가운데에서는 양수이고 끝 가까이에서는 음수인 격자비]
$\theta = \tfrac{1}{2}$, $J = 40$, $r = 1.2$라 합시다. 가운데 점에만 값 $1$이 있으면 그 점의 첫 값은 약 $0.0847$로 양수입니다. 그런데 $x_1$에만 값 $1$이 있으면 그 점의 첫 값은 약 $-0.0109$입니다. 끝에 붙은 점은 열을 더 빨리 잃기 때문입니다. (5)의 식이 양수라는 것만 보고 (2)의 (ii)와 같은 결론을 내릴 수 없습니다.
:::

:::counterexample[제곱합으로는 안정하고 최댓값으로는 아닌 중간의 무게]
$\theta = \tfrac{1}{4}$, $r = 0.9$라 합시다. $2r(1 - 2\theta) = 0.9 \le 1$이므로 (3)의 (iii)에 의해 제곱합은 늘지 않습니다. $2r(1 - \theta) = 1.35 > 1$이므로 $J = 2$, $f(x_1) = 1$이면 첫 값은 $\tfrac{1 - 1.35}{1 + 0.45} \approx -0.241$입니다.
:::

## 확인 질문

:::check[$\theta = \tfrac{3}{4}$이면 (2)와 (3)의 (iii)은 각각 어떤 격자비에서 쓸 수 있는가? 걸음을 아주 크게 하면 빠른 성분에는 대략 얼마가 곱해지는가?]
(2)의 조건은 $2r \cdot \tfrac{1}{4} \le 1$, 곧 $r \le 2$입니다. (3)의 (iii)은 $\theta \ge \tfrac{1}{2}$이므로 모든 $r$에서 쓸 수 있습니다. (4)에 의해 $r$이 아주 크면 곱해지는 수는 $-\tfrac{1/4}{3/4} = -\tfrac{1}{3}$에 가깝습니다. 부호는 바뀌지만 걸음마다 셋으로 나뉘어 줄어듭니다.
:::

:::check[$\theta = \tfrac{1}{4}$인 방법에서 (3)의 (iii)이 허락하는 가장 큰 시각의 간격은 양함수 차분법의 몇 배인가?]
조건 $2r(1 - 2\theta) \le 1$은 $\theta = \tfrac{1}{4}$에서 $r \le 1$이고 $\theta = 0$에서 $r \le \tfrac{1}{2}$입니다. 두 배입니다. 그래도 $k \le h^2$이라는 꼴의 제한이 남으므로, 자리의 간격을 반으로 줄이면 걸음 수가 네 배가 되는 것은 같습니다.
:::
