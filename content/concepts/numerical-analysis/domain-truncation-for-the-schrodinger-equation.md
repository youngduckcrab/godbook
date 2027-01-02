---
title: 영역을 자를 때의 오차와 되비침
title_en: Domain Truncation and Reflection for the Schrödinger Equation
aliases: [슈뢰딩거 방정식의 영역 자르기, 인공 경계, 흡수 퍼텐셜, 투명 경계 조건, 주기 상자의 되돌아옴, artificial boundary, absorbing potential, transparent boundary condition, wrap-around]
kind: theorem
field: numerical-analysis
msc: ["65M85", "35Q41", "65M15"]
level: grad
summary: "직선 위의 슈뢰딩거 방정식을 유한한 구간에서 계산할 때 생기는 오차를 어림한다. 오차는 끝의 좁은 층에 닿은 해와 그 도함수의 크기로 눌리고, 가우스 파동묶음에서는 필요한 구간의 길이를 적을 수 있다. 파가 끝에 닿은 뒤에는 벽에서 되비치거나 주기 상자를 돌아 나와 오차가 답만큼 커진다. 흡수 퍼텐셜이 되비침을 없애지 못하는 까닭과, 적은 가정 아래에서의 투명 경계 조건도 증명한다."
requires: [absolute-value, exponential-function, derivative-and-monotonicity, modulus-of-complex-number, complex-exponential-function, hilbert-space, gaussian-integral, tonelli-fubini-theorem, swapping-improper-integrals, uniform-convergence-and-derivative, rapidly-decreasing-functions-on-rn, fourier-transform-and-derivatives-on-rn, laplace-transform, laplace-transform-of-derivatives-and-convolutions, laplace-transform-table, sobolev-space-h1-zero, restriction-and-zero-extension-in-l2, complex-l2-and-sobolev-spaces, unitary-groups-and-their-generators, free-schrodinger-equation, free-schrodinger-propagator, gaussian-wave-packets, schrodinger-equation-by-eigenfunctions]
proof: full
sources:
  - ref: mennemann-juengel-pml-and-transparent-boundaries
    loc: "1절 Introduction, p.2; 2.1절의 Perfectly Matched Layers, p.5–6; 2.2절 Wave packets, 식 (18)–(19), p.11–12"
    checked: original
    note: "전체 공간의 문제를 유한한 구간에서 풀 때 끝에서 생기는 가짜 되비침을 없애야 한다는 문제와, 끝의 층에서 파를 줄이는 방법의 설명은 p.2 와 p.5–6 에 있다. 그곳의 층은 좌표를 복소수로 바꾸는 것이어서 (4)의 흡수 퍼텐셜과는 다르다. (5)의 조건은 식 (19)와 같다. 출처는 처음 상태가 구간 안에 지지되고 바깥의 퍼텐셜이 0 이라는 가정 아래 잘 알려진 것이라고만 적고 증명을 다른 논문에 맡긴다. 반례 '바깥에 상수 퍼텐셜이 있을 때의 투명 조건'은 바깥의 퍼텐셜이 시각에만 의존하는 경우를 위상을 곱해 (19)로 돌리는 p.11–12 의 계산과 같은 대상이다. 어림 (1)–(3), (4)와 (6)의 증명, 가정을 적은 (5)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\ell > 0$, $T > 0$은 실수, $I_\ell = (-\ell, \ell)$이고 $V : \mathbb{R} \to \mathbb{R}$는 유계이며 상자마다 적분가능하다. 기호는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이고, $\mathbf{L}^2(I_\ell; \mathbb{C})$의 노름을 $\lVert \cdot \rVert_{I_\ell}$, $I_\ell$로의 제한을 $\operatorname{res}$로 쓴다.

**직선 위의 해.** 연속함수 $u : [0, T] \to \mathbf{H}^1(\mathbb{R}; \mathbb{C})$가 모든 $\varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})$와 $t \in [0, T]$에서
$$
\begin{aligned}
&i\frac{d}{dt}\langle u(t), J\varphi \rangle \\
&= \tfrac{1}{2}\langle \mathsf{D}u(t), J\varphi' \rangle + \langle \mathsf{M}_Vu(t), J\varphi \rangle
\end{aligned}
$$
를 만족한다고 하자.

**자른 문제.** $U_\ell(t)$는 $\Omega = I_\ell$과 $V|_{I_\ell}$에 대한 [[schrodinger-equation-by-eigenfunctions|고유함수로 푸는 방법]]의 유니터리 군이다. 곧 양 끝에서 $0$인 문제의 해를 준다. $\chi : \mathbb{R} \to [0, 1]$은 두 번 연속미분가능하고 $|x| \ge \ell$에서 $0$이며, $u_\ell(t) = U_\ell(t)\operatorname{res}(\mathsf{M}_\chi u(0))$이라 한다.

다음이 성립한다.

1. (**자른 오차**) $0 \le t \le T$이면
   $$
   \begin{aligned}
   &\lVert \operatorname{res}(\mathsf{M}_\chi u(t)) - u_\ell(t) \rVert_{I_\ell} \\
   &\le \int_0^t\bigl\lVert \tfrac{1}{2}\mathsf{M}_{\chi''}u(\tau) \\
   &\qquad\quad + \mathsf{M}_{\chi'}\mathsf{D}u(\tau) \bigr\rVert\,d\tau
   \end{aligned}
   $$
   이다.
2. (**가우스 파동묶음에 필요한 길이**) $V = 0$이고 $s > 0$, $x_0$, $p$가 실수이며 $u$는 처음 상태가 $(\pi s^2)^{-1/4}\exp\bigl( -\tfrac{(x - x_0)^2}{2s^2} + ip(x - x_0) \bigr)$인 해라 하자. $s_t = s\sqrt{1 + t^2/s^4}$로 쓴다. $|x| \le \ell - 1$에서 $\chi(x) = 1$이고, $\ell - 1 < |x| < \ell$에서 $r = \ell - |x|$일 때 $\chi(x) = 10r^3 - 15r^4 + 6r^5$이라 하자. $0 \le t \le T$, $z \ge 0$이고
   $$
   \ell - 1 \ge |x_0| + |p|t + zs_t
   $$
   이면 (1)의 왼쪽은
   $$
   t\,e^{-z^2/2}\Bigl( 3 + 2|p| + \frac{2\sqrt{1 + z}}{s} \Bigr)
   $$
   이하이고, $\lVert u(t) - \mathsf{M}_\chi u(t) \rVert \le e^{-z^2/2}$이다.
3. (**파가 빠져나간 뒤**) $V = 0$이고 $f \in \mathcal{R}^2(\mathbb{R}; \mathbb{C})$가 절대적분가능하며 $u(0) = Jf$이면, $0 < t \le T$에서
   $$
   \begin{aligned}
   &\lVert \operatorname{res}u(t) - u_\ell(t) \rVert_{I_\ell} \\
   &\ \ge \lVert \mathsf{M}_\chi u(0) \rVert - \Bigl( \frac{\ell}{\pi t} \Bigr)^{1/2}\int_{\mathbb{R}}|f|
   \end{aligned}
   $$
   이다.
4. (**흡수 퍼텐셜**)
   - (i) $A$가 $\mathbf{L}^2(\mathbb{R}; \mathbb{C})$의 유니터리 군의 생성작용소, $w : \mathbb{R} \to [0, \infty)$가 유계이고 상자마다 적분가능하다고 하자. $v : [0, T] \to \mathbf{L}^2(\mathbb{R}; \mathbb{C})$가 C¹이고 모든 $t$에서 $v(t) \in D(A)$, $iv'(t) = Av(t) - i\mathsf{M}_wv(t)$이면 $\tfrac{d}{dt}\lVert v(t) \rVert^2 = -2\langle \mathsf{M}_wv(t), v(t) \rangle \le 0$이다.
   - (ii) $k > 0$, $w_0 > 0$이고, $k_c$는 $k_c^2 = k^2 + 2iw_0$이며 허수부가 양수인 복소수라 하자. 연속미분가능하고 유계인 $\psi : \mathbb{R} \to \mathbb{C}$가 $x < 0$에서 $\psi'' = -k^2\psi$, $x > 0$에서 $-\tfrac{1}{2}\psi'' - iw_0\psi = \tfrac{1}{2}k^2\psi$이고 $x < 0$에서 $\psi(x) = e^{ikx} + \mathsf{r}e^{-ikx}$이면
     $$
     \begin{aligned}
     \mathsf{r} &= \frac{k - k_c}{k + k_c}, \\
     |\mathsf{r}| &= \frac{2w_0}{|k + k_c|^2} \le \frac{w_0}{2k^2}
     \end{aligned}
     $$
     이고 그런 $\psi$는 있다. $k$를 고정하고 $w_0 \to \infty$이면 $|\mathsf{r}| \to 1$이다.
5. (**투명 경계 조건**) $u : [\ell, \infty) \times [0, \infty) \to \mathbb{C}$가 연속이고, 연속인 $\partial_tu$, $\partial_xu$, $\partial_x^2u$를 가지며, 실수 $C$와 자연수 $N$이 있어 이 네 함수의 절댓값이 모두 $C(1 + t)^N$ 이하라 하자. 또 $x \ge \ell$, $t \ge 0$에서 $i\partial_tu = -\tfrac{1}{2}\partial_x^2u$이고 $u(x, 0) = 0$이라 하자. 그러면 모든 $t > 0$에서
   $$
   \begin{aligned}
   &\int_0^t\partial_xu(\ell, \tau)\,d\tau \\
   &= -e^{-i\pi/4}\sqrt{\frac{2}{\pi}}\int_0^t\frac{u(\ell, \tau)}{\sqrt{t - \tau}}\,d\tau
   \end{aligned}
   $$
   이다. 따라서 오른쪽은 $t$에 대하여 미분가능하고 그 도함수는 $\partial_xu(\ell, t)$이다. $f \in \mathcal{S}(\mathbb{R})$가 $x \ge \ell$에서 $0$이면 $V = 0$이고 처음 값이 $f$인 [[free-schrodinger-equation|자유 슈뢰딩거 방정식]]의 (2)의 (i)의 해는 이 가정을 만족한다.
6. (**주기 상자**) $f \in \mathcal{S}(\mathbb{R})$이고 $u$가 $V = 0$, 처음 값 $f$인 같은 (2)의 (i)의 해이면
   $$
   \widetilde{u}(x, t) = \sum_{m \in \mathbb{Z}}u(x + 2m\ell, t)
   $$
   는 $\mathbb{R} \times [0, T]$에서 절대수렴한다. $\widetilde{u}$는, 연속이고 연속인 $\partial_t$, $\partial_x$, $\partial_x^2$을 가지며 $x$에 대하여 주기가 $2\ell$이고 $i\partial_t\widetilde{u} = -\tfrac{1}{2}\partial_x^2\widetilde{u}$인 함수 가운데 처음 값이 $\sum_mf(x + 2m\ell)$인 하나뿐인 것이다.
:::

:::english
Let $\ell > 0$, $T > 0$ be real, $I_\ell = (-\ell, \ell)$, and let $V : \mathbb{R} \to \mathbb{R}$ be bounded and integrable on boxes. Write $\lVert \cdot \rVert_{I_\ell}$ for the norm of $\mathbf{L}^2(I_\ell; \mathbb{C})$ and $\operatorname{res}$ for restriction to $I_\ell$.

**Solution on the line.** Let $u : [0, T] \to \mathbf{H}^1(\mathbb{R}; \mathbb{C})$ be continuous with $i\frac{d}{dt}\langle u(t), J\varphi \rangle = \tfrac{1}{2}\langle \mathsf{D}u(t), J\varphi' \rangle + \langle \mathsf{M}_Vu(t), J\varphi \rangle$ for all $\varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})$ and $t \in [0, T]$.

**Truncated problem.** Let $U_\ell(t)$ be the unitary group of the entry on solution by eigenfunctions for $\Omega = I_\ell$ and $V|_{I_\ell}$; it solves the problem with zero boundary values. Let $\chi : \mathbb{R} \to [0, 1]$ be twice continuously differentiable and zero for $|x| \ge \ell$, and put $u_\ell(t) = U_\ell(t)\operatorname{res}(\mathsf{M}_\chi u(0))$.

The following hold.

1. (**Truncation error**) For $0 \le t \le T$, $\lVert \operatorname{res}(\mathsf{M}_\chi u(t)) - u_\ell(t) \rVert_{I_\ell} \le \int_0^t\lVert \tfrac{1}{2}\mathsf{M}_{\chi''}u(\tau) + \mathsf{M}_{\chi'}\mathsf{D}u(\tau) \rVert\,d\tau$.
2. (**Length needed for a Gaussian packet**) Let $V = 0$, let $s > 0$, $x_0$, $p$ be real and let $u$ be the solution with initial state $(\pi s^2)^{-1/4}\exp\bigl( -\tfrac{(x - x_0)^2}{2s^2} + ip(x - x_0) \bigr)$. Put $s_t = s\sqrt{1 + t^2/s^4}$. Let $\chi(x) = 1$ for $|x| \le \ell - 1$ and $\chi(x) = 10r^3 - 15r^4 + 6r^5$ with $r = \ell - |x|$ for $\ell - 1 < |x| < \ell$. If $0 \le t \le T$, $z \ge 0$ and $\ell - 1 \ge |x_0| + |p|t + zs_t$, then the left side of (1) is at most $t\,e^{-z^2/2}\bigl( 3 + 2|p| + \frac{2\sqrt{1 + z}}{s} \bigr)$, and $\lVert u(t) - \mathsf{M}_\chi u(t) \rVert \le e^{-z^2/2}$.
3. (**After the wave has left**) If $V = 0$, $f \in \mathcal{R}^2(\mathbb{R}; \mathbb{C})$ is absolutely integrable and $u(0) = Jf$, then for $0 < t \le T$, $\lVert \operatorname{res}u(t) - u_\ell(t) \rVert_{I_\ell} \ge \lVert \mathsf{M}_\chi u(0) \rVert - \bigl( \frac{\ell}{\pi t} \bigr)^{1/2}\int_{\mathbb{R}}|f|$.
4. (**Absorbing potentials**)
   - (i) Let $A$ be the generator of a unitary group on $\mathbf{L}^2(\mathbb{R}; \mathbb{C})$ and let $w : \mathbb{R} \to [0, \infty)$ be bounded and integrable on boxes. If $v : [0, T] \to \mathbf{L}^2(\mathbb{R}; \mathbb{C})$ is C¹ with $v(t) \in D(A)$ and $iv'(t) = Av(t) - i\mathsf{M}_wv(t)$ for all $t$, then $\tfrac{d}{dt}\lVert v(t) \rVert^2 = -2\langle \mathsf{M}_wv(t), v(t) \rangle \le 0$.
   - (ii) Let $k > 0$, $w_0 > 0$ and let $k_c$ be the complex number with positive imaginary part and $k_c^2 = k^2 + 2iw_0$. If a bounded continuously differentiable $\psi : \mathbb{R} \to \mathbb{C}$ satisfies $\psi'' = -k^2\psi$ for $x < 0$, $-\tfrac{1}{2}\psi'' - iw_0\psi = \tfrac{1}{2}k^2\psi$ for $x > 0$ and $\psi(x) = e^{ikx} + \mathsf{r}e^{-ikx}$ for $x < 0$, then $\mathsf{r} = \frac{k - k_c}{k + k_c}$ and $|\mathsf{r}| = \frac{2w_0}{|k + k_c|^2} \le \frac{w_0}{2k^2}$, and such a $\psi$ exists. For fixed $k$, $|\mathsf{r}| \to 1$ as $w_0 \to \infty$.
5. (**Transparent boundary condition**) Let $u : [\ell, \infty) \times [0, \infty) \to \mathbb{C}$ be continuous with continuous $\partial_tu$, $\partial_xu$, $\partial_x^2u$, and let all four be bounded in absolute value by $C(1 + t)^N$ for some real $C$ and natural number $N$. Suppose $i\partial_tu = -\tfrac{1}{2}\partial_x^2u$ and $u(x, 0) = 0$ for $x \ge \ell$, $t \ge 0$. Then for all $t > 0$
   $$
   \begin{aligned}
   &\int_0^t\partial_xu(\ell, \tau)\,d\tau \\
   &= -e^{-i\pi/4}\sqrt{\frac{2}{\pi}}\int_0^t\frac{u(\ell, \tau)}{\sqrt{t - \tau}}\,d\tau.
   \end{aligned}
   $$
   Hence the right side is differentiable in $t$ with derivative $\partial_xu(\ell, t)$. If $f \in \mathcal{S}(\mathbb{R})$ vanishes for $x \ge \ell$, the solution of the free equation with initial value $f$ in (2)(i) of the entry on the free Schrödinger equation satisfies these assumptions.
6. (**Periodic box**) Let $f \in \mathcal{S}(\mathbb{R})$ and let $u$ be the solution from the same (2)(i) with $V = 0$ and initial value $f$. Then $\widetilde{u}(x, t) = \sum_{m \in \mathbb{Z}}u(x + 2m\ell, t)$ converges absolutely on $\mathbb{R} \times [0, T]$. Among functions that are continuous with continuous $\partial_t$, $\partial_x$, $\partial_x^2$, have period $2\ell$ in $x$ and satisfy $i\partial_t\widetilde{u} = -\tfrac{1}{2}\partial_x^2\widetilde{u}$, it is the only one with initial value $\sum_mf(x + 2m\ell)$.
:::

## 직관

넓은 호수의 물결을 작은 수조에서 흉내 낸다고 합시다. 물결이 수조의 벽에 닿기 전에는 수조에서나 호수에서나 똑같이 보입니다. 닿고 나면 다릅니다. 호수의 물결은 그대로 지나가지만 수조의 물결은 벽에 부딪혀 돌아옵니다. 수조 안의 물을 아무리 정밀하게 재도 이 차이는 줄지 않습니다.

컴퓨터로 직선 위의 슈뢰딩거 방정식을 풀 때도 수조가 필요합니다. 격자를 아무리 잘게 해도 수조의 크기에서 오는 오차는 남습니다. (1)은 그 오차가 벽 가까운 층에 닿은 파의 크기로 눌린다고 말합니다. 파동묶음의 중심은 $|p|t$만큼 움직이고 폭은 $s_t$로 넓어지므로, 둘을 합친 것보다 수조가 넉넉히 커야 합니다. (2)가 그 길이를 적은 것입니다. 오래 계산하면 폭도 거의 시간에 비례해 커진다는 것을 잊기 쉽습니다. 거꾸로 시간이 충분히 지나면 참해는 구간 안에 거의 남지 않는데, 벽이 있는 수조의 물결은 크기를 하나도 잃지 않습니다. (3)은 그때의 오차가 답의 크기와 같은 정도라는 것을 말합니다.

끝을 다루는 방법은 대체로 넷입니다.

| 끝을 다루는 방법 | 파가 닿은 뒤 | 언제 쓰는가 |
|---|---|---|
| 끝의 값이 $0$ | 벽에서 되비친다 | 파가 닿기 전까지만 |
| 주기 상자 | 반대쪽에서 들어온다 | 푸리에 변환을 쓸 때, 닿기 전까지만 |
| 흡수 퍼텐셜 | 일부가 되비치고 일부가 남는다 | 에너지의 범위를 알 때 |
| 투명 경계 조건 | 빠져나간다 | 바깥의 퍼텐셜이 $0$이고 처음 상태가 안쪽에 있을 때 |

흡수 퍼텐셜은 벽 앞에 스펀지를 두는 것과 같습니다. 스펀지가 너무 약하면 파가 벽까지 갔다가 돌아옵니다. 너무 단단하면 스펀지 자체가 벽이 됩니다. (4)의 (ii)에서 $w_0$을 키우면 되비침이 $1$에 가까워지는 것이 이 뜻입니다. 그래서 $w$를 $0$에서 시작해 천천히 키웁니다. 느린 파일수록 잘 지워지지 않습니다.

투명 경계 조건은 바깥의 방정식을 미리 풀어 끝에서의 관계로 바꾼 것입니다. 되비침이 없는 대신 지나간 모든 시각의 값을 기억해야 합니다. 바깥에 퍼텐셜이 있으면 이 식은 맞지 않습니다.

:::figure{name="domain-truncation-for-the-schrodinger-equation" alt="구간의 끝이 10이고 시각이 3인 두 그림이다. 직선 위의 해의 봉우리는 구간 오른쪽 밖에 있다. 위 그림에서는 벽에서 되비친 봉우리가 구간의 오른쪽 절반에 있고, 아래 그림에서는 주기 상자의 봉우리가 왼쪽 끝으로 들어와 왼쪽 절반에 있다."}
예시의 묶음 $x_0 = 0$, $p = 5$, $s = 1$입니다. 아래의 주기 상자는 (6)의 합이고, 위의 벽은 끝 $x = \ell$에 대하여 부호를 바꾸어 되비춘 처음 상태를 더한 뒤 주기 $4\ell$로 같은 합을 쓴 것입니다. 시각 $t$를 키우면 묶음이 끝에 닿을 때부터 계산이 직선 위의 해와 달라집니다. $\ell$을 늘리면 그 시각이 늦어집니다. 오차는 구간 안의 차의 노름을 수치로 계산한 것입니다.
:::

## 증명

:::idea
(1)은 $\mathsf{M}_\chi u$가 자른 문제를 원천항이 있는 꼴로 만족한다는 것과 뒤아멜 공식이다. (3)은 자른 문제의 해는 크기를 잃지 않는데 참해는 구간 안에서 작아진다는 것이다. (5)는 시각에 대한 라플라스 변환으로 반직선의 방정식을 상미분방정식으로 바꾼다.
:::

:::hint
$v$가 구간의 끝에서 $0$인 함수이면 $\chi v$를 $0$으로 늘인 것이 직선 위의 시험함수가 된다. $\langle \mathsf{D}u, \mathsf{D}(\chi v) \rangle$를 $\langle \mathsf{D}(\chi u), \mathsf{D}v \rangle$로 고쳐 보라.
:::

:::hint
(5)에서 변환 $\widehat{u}(x, s)$는 $\partial_x^2\widehat{u} = \lambda^2\widehat{u}$를 만족한다. $\partial_x\widehat{u} + \lambda\widehat{u}$가 유계라는 것을 쓰라.
:::

:::proof
**(1).** $u_\chi(t) = \operatorname{res}(\mathsf{M}_\chi u(t))$로 쓴다. 먼저 $u_\chi(t) \in \mathbf{H}^1_0(I_\ell; \mathbb{C})$이다. $\lambda > 1$이면 $x$에서의 값이 $\chi(\lambda x)$인 함수 $\chi_\lambda$는 $I_\ell$ 안의 콤팩트 집합 밖에서 $0$이므로 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (3)의 (ii)를 실수부와 허수부에 써서 $\operatorname{res}(\mathsf{M}_{\chi_\lambda}u(t)) \in \mathbf{H}^1_0(I_\ell; \mathbb{C})$이다. $\lambda \to 1$이면 $\chi_\lambda$와 $\chi_\lambda'$은 $\chi$와 $\chi'$으로 고르게 수렴하므로 극한도 이 닫힌 부분공간에 든다.

방정식을 적분하면 $i\langle u(t) - u(0), y \rangle = \int_0^t\bigl( \tfrac{1}{2}\langle \mathsf{D}u, \mathsf{D}y \rangle + \langle \mathsf{M}_Vu, y \rangle \bigr)d\tau$가 $y = J\varphi$에서 성립한다. 양쪽은 $\mathbf{H}^1$의 노름에 대하여 $y$의 연속함수이고 $J\varphi$들은 $\mathbf{H}^1(\mathbb{R}; \mathbb{C})$에서 조밀하므로([[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (5)의 (ii)) 모든 $y \in \mathbf{H}^1(\mathbb{R}; \mathbb{C})$에서 성립한다.

$v \in \mathbf{H}^1_0(I_\ell; \mathbb{C})$라 하고 $0$으로 늘인 것도 $v$로 쓴다. $v$는 시험함수의 극한이므로 늘인 것은 $\mathbf{H}^1(\mathbb{R}; \mathbb{C})$에 들고 그 약한 도함수는 $\mathsf{D}v$를 늘인 것이다. $y = \mathsf{M}_\chi v$로 둔다. 구간 위의 내적으로 쓰면 같은 항목의 (7)의 (iv)에 의해
$$
\begin{aligned}
&\langle \mathsf{D}u, \mathsf{D}(\mathsf{M}_\chi v) \rangle \\
&= \langle \mathsf{M}_\chi\mathsf{D}u, \mathsf{D}v \rangle + \langle \mathsf{M}_{\chi'}\mathsf{D}u, v \rangle \\
&= \langle \mathsf{D}u_\chi, \mathsf{D}v \rangle - \langle \mathsf{M}_{\chi'}u, \mathsf{D}v \rangle \\
&\quad + \langle \mathsf{M}_{\chi'}\mathsf{D}u, v \rangle
\end{aligned}
$$
이다. 가운데 항은 (6)의 (ii)의 부분적분으로 $\langle \mathsf{D}(\mathsf{M}_{\chi'}u), v \rangle = \langle \mathsf{M}_{\chi''}u + \mathsf{M}_{\chi'}\mathsf{D}u, v \rangle$이다. 따라서 $g = \operatorname{res}\bigl( \tfrac{1}{2}\mathsf{M}_{\chi''}u + \mathsf{M}_{\chi'}\mathsf{D}u \bigr)$로 두면 $g$는 $t$의 연속함수이고
$$
\begin{aligned}
&i\frac{d}{dt}\langle u_\chi, v \rangle \\
&= \tfrac{1}{2}\langle \mathsf{D}u_\chi, \mathsf{D}v \rangle + \langle \mathsf{M}_Vu_\chi, v \rangle + \langle g, v \rangle
\end{aligned}
$$
이다. $v$가 $U_\ell$의 생성작용소 $A_\ell$의 정의역에 들면 $u_\chi \in \mathbf{H}^1_0(I_\ell; \mathbb{C})$이므로 처음 두 항의 합은 $\langle u_\chi, A_\ell v \rangle$이다([[schrodinger-equation-by-eigenfunctions|고유함수로 푸는 방법]]의 (2)). $u_\ell$은 $g = 0$인 같은 식을 만족하고 두 함수는 $t = 0$에서 같다. [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (4)를 차 $u_\chi - u_\ell$에 쓰면 (1)이다.

**(2).** [[gaussian-wave-packets|가우스 파동묶음]]의 (1)을 $x_0$만큼 옮기면, $y = x - x_0 - pt$, $\zeta = 1 + it/s^2$일 때
$$
\begin{aligned}
u(x, t) &= (\pi s^2)^{-1/4}\zeta^{-1/2} \\
&\quad \cdot \exp\Bigl( -\frac{y^2}{2s^2\zeta} + ip(x - x_0) \\
&\qquad\quad - \frac{ip^2t}{2} \Bigr)
\end{aligned}
$$
이다. 처음 상태가 급감소함수이므로 자유 슈뢰딩거 방정식의 (1)과 (4)의 (ii)에 의해 이것은 $\mathbf{H}^1(\mathbb{R}; \mathbb{C})$의 값을 갖는 연속함수이고, (3)에 의해 위에서 가정한 식을 만족한다. $s^2|\zeta| = ss_t$이고 $\operatorname{Re}\zeta^{-1} = s^2/s_t^2$이므로
$$
\begin{aligned}
|u|^2 &= \frac{1}{\sqrt{\pi}\,s_t}e^{-y^2/s_t^2}, \\
|\partial_xu| &\le \Bigl( |p| + \frac{|y|}{ss_t} \Bigr)|u|
\end{aligned}
$$
이다. $0 \le \tau \le t$이면 $s_\tau \le s_t$이므로 $|x| \ge \ell - 1$인 점에서 시각 $\tau$의 $|y|$는 $zs_\tau$ 이상이다. $E(z) = \tfrac{2}{\sqrt{\pi}}\int_z^\infty e^{-r^2}dr$는 $r = z + r'$으로 바꾸면 $e^{-z^2}$ 이하이고, 부분적분하면
$$
\begin{aligned}
&\frac{2}{\sqrt{\pi}}\int_z^\infty r^2e^{-r^2}dr \\
&= \frac{z}{\sqrt{\pi}}e^{-z^2} + \tfrac{1}{2}E(z) \\
&\le \tfrac{3}{5}(1 + z)e^{-z^2}
\end{aligned}
$$
이다. 따라서 $|x| \ge \ell - 1$에서 $u(\tau)$의 노름은 $e^{-z^2/2}$ 이하이고 $\mathsf{D}u(\tau)$의 노름은 $e^{-z^2/2}\bigl( |p| + \tfrac{4}{5s}\sqrt{1 + z} \bigr)$ 이하이다($\tfrac{3}{5} < \tfrac{16}{25}$). $q(r) = 10r^3 - 15r^4 + 6r^5$이면 $q' = 30r^2(1 - r)^2 \le \tfrac{15}{8}$이고 $q'' = 60r(1 - r)(1 - 2r)$의 절댓값은 $\tfrac{10}{\sqrt{3}} < 6$ 이하이다. $q$의 값은 $0$에서 $0$, $1$에서 $1$이고 두 점에서 $q' = q'' = 0$이므로 $\chi$는 두 번 연속미분가능하다. (1)의 피적분함수는 $e^{-z^2/2}\bigl( 3 + \tfrac{15}{8}|p| + \tfrac{15}{8} \cdot \tfrac{4}{5s}\sqrt{1 + z} \bigr)$ 이하이고 $\tfrac{15}{8} \cdot \tfrac{4}{5} = \tfrac{3}{2}$이다. 마지막 말은 $|1 - \chi| \le 1$이고 $|x| \le \ell - 1$에서 $1 - \chi = 0$이기 때문이다.

**(3).** 자유 슈뢰딩거 방정식의 (3)에 의해 $u(t) = U_0(t)Jf$이고, [[free-schrodinger-propagator|자유 전파핵]]의 (2)와 (3)에 의해 이것을 주는 연속함수의 절댓값은 $(2\pi t)^{-1/2}\int|f|$ 이하이다. 따라서 $\lVert \operatorname{res}u(t) \rVert_{I_\ell} \le (2\ell)^{1/2}(2\pi t)^{-1/2}\int|f|$이다. $U_\ell(t)$는 유니터리이므로 $\lVert u_\ell(t) \rVert_{I_\ell} = \lVert \mathsf{M}_\chi u(0) \rVert$이고 삼각부등식에서 (3)이 나온다.

**(4).** (i) $\tfrac{d}{dt}\lVert v \rVert^2 = 2\operatorname{Re}\langle v', v \rangle = 2\operatorname{Re}\bigl( -i\langle Av, v \rangle - \langle \mathsf{M}_wv, v \rangle \bigr)$이고 $\langle Av, v \rangle$는 실수이다.
(ii) $k_c = a + ib$, $b > 0$이면 $2ab = 2w_0 > 0$이므로 $a > 0$이고 $a^2 = k^2 + b^2 > k^2$이다. $x > 0$에서 식은 $\psi'' = -k_c^2\psi$이므로 해는 $e^{ik_cx}$와 $e^{-ik_cx}$의 일차결합이고, 뒤의 것은 유계가 아니므로 $\psi(x) = \mathsf{t}e^{ik_cx}$이다. $0$에서 값과 도함수가 이어지는 것은 $1 + \mathsf{r} = \mathsf{t}$, $k(1 - \mathsf{r}) = k_c\mathsf{t}$인 것과 같고, 풀면 $\mathsf{r}$의 식이다. $(k - k_c)(k + k_c) = -2iw_0$이므로 $|\mathsf{r}| = 2w_0/|k + k_c|^2$이고 $|k + k_c| \ge k + a \ge 2k$이다. $w_0 \to \infty$이면 $|k_c| \to \infty$이므로 $|\mathsf{r}| = |k/k_c - 1|/|k/k_c + 1| \to 1$이다.

**(5).** $s > 0$에 대하여 $\widehat{u}(x, s) = \int_0^\infty u(x, t)e^{-st}dt$로 두고, 다른 함수의 변환도 모자를 씌워 쓴다. 복소숫값 함수의 변환은 실수부와 허수부마다 잡는다. 가정의 어림에 의해 네 함수의 변환은 모두 있고 $x$에 대하여 유계이다. [[swapping-improper-integrals|두 이상적분의 순서 바꾸기]]의 (1)과 (3)에 의해 이 변환들은 $x$에 대하여 연속이고 $\widehat{u}(x, s) - \widehat{u}(\ell, s) = \int_\ell^x\widehat{\partial_xu}$이므로 $\partial_x\widehat{u} = \widehat{\partial_xu}$이다. 같은 까닭으로 $\partial_x^2\widehat{u} = \widehat{\partial_x^2u}$이다. $u(x, 0) = 0$이므로 [[laplace-transform-of-derivatives-and-convolutions|도함수의 변환]] (1)에서 $\widehat{\partial_tu} = s\widehat{u}$이고, 방정식은
$$
\begin{aligned}
\partial_x^2\widehat{u} &= -2is\,\widehat{u} = \lambda^2\widehat{u}, \\
\lambda &= \sqrt{2s}\,e^{-i\pi/4}
\end{aligned}
$$
가 된다. $g = \partial_x\widehat{u} + \lambda\widehat{u}$는 $\partial_xg = \lambda g$를 만족하므로 $g(x) = g(\ell)e^{\lambda(x - \ell)}$이다. $\operatorname{Re}\lambda = \sqrt{s} > 0$인데 $g$는 유계이므로 $g = 0$이다. 따라서 $\widehat{\partial_xu}(\ell, s) = -\sqrt{2s}\,e^{-i\pi/4}\,\widehat{u}(\ell, s)$이다.

$s$로 나누면 왼쪽은 같은 항목의 (3)에 의해 $\int_0^t\partial_xu(\ell, \tau)d\tau$의 변환이다. $t^{-1/2}$의 변환은 $\sqrt{\pi/s}$이므로([[laplace-transform-table|라플라스 변환의 표]]의 (1)) 오른쪽 $-e^{-i\pi/4}\sqrt{2/s}\,\widehat{u}(\ell, s)$는 그 항목의 (5)에 의해 구하는 식의 오른쪽의 변환이다. 두 함수는 $t > 0$에서 연속이므로 [[laplace-transform|라플라스 변환]]의 (4)에 의해 같다. 왼쪽이 연속함수의 적분이므로 미분할 수 있다.

$f \in \mathcal{S}(\mathbb{R})$이면 $u(x, t) = \int\mathsf{F}f(\xi)e^{2\pi ix\xi - 2\pi^2it\xi^2}d\xi$이고, $u$, $\partial_xu$, $\partial_x^2u$, $\partial_tu$의 절댓값은 $\int(1 + 4\pi^2\xi^2)|\mathsf{F}f(\xi)|d\xi$의 두 배 이하이다.

**(6).** $0 \le t \le T$라 하자. $G(\xi, t) = \mathsf{F}f(\xi)e^{-2\pi^2it\xi^2}$이면 [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 부분적분에 의해
$$
\begin{aligned}
&(1 + 4\pi^2x^2)u(x, t) \\
&= \int_{\mathbb{R}}\bigl( G - \partial_\xi^2G \bigr)(\xi, t)\,e^{2\pi ix\xi}\,d\xi
\end{aligned}
$$
이다. $G - \partial_\xi^2G$는 $\mathsf{F}f$와 그 두 번까지의 도함수에 $\xi$와 $t$의 다항식을 곱한 것들의 합에 절댓값이 $1$인 함수를 곱한 것이다. 따라서 $x$와 $t \in [0, T]$에 무관한 $B$가 있어 $|u(x, t)| \le B/(1 + 4\pi^2x^2)$이다. $G$에 $2\pi i\xi$, $(2\pi i\xi)^2$, $-2\pi^2i\xi^2$을 곱해 같은 계산을 하면 $\partial_xu$, $\partial_x^2u$, $\partial_tu$도 그렇다. 그러므로 $\widetilde{u}$의 합과 항별로 미분한 합은 $x$의 유계구간과 $[0, T]$ 위에서 고르게 절대수렴하고, [[uniform-convergence-and-derivative|고른 수렴과 도함수]]에 의해 항별로 미분할 수 있다. $\widetilde{u}$는 방정식을 만족하고 주기가 $2\ell$이다.

같은 처음 값을 갖는 두 함수의 차를 $d$라 하면
$$
\begin{aligned}
&\frac{d}{dt}\int_{-\ell}^{\ell}|d|^2dx \\
&= 2\operatorname{Re}\int_{-\ell}^{\ell}\tfrac{i}{2}\,\partial_x^2d\;\overline{d}\,dx \\
&= -\operatorname{Re}\,i\int_{-\ell}^{\ell}|\partial_xd|^2dx = 0
\end{aligned}
$$
이다. 주기성 때문에 부분적분의 끝 항이 지워졌다. 처음에 $0$이므로 $d = 0$이다.
:::

## 예시와 반례

:::example[가우스 파동묶음에 필요한 구간]
$x_0 = 0$, $p = 5$, $s = 1$이고 $t = 1$까지 갑니다. 중심은 $5$만큼 움직이고 $s_t = \sqrt{2}$입니다. 여러 $\ell$에서 (2)의 $z$와 상한, 실제 오차를 적습니다.

| $\ell$ | $z$ | $\chi u - u_\ell$의 노름 | 상한 |
|---|---|---|---|
| $8$ | $1.41$ | $7.1 \times 10^{-2}$ | $5.9$ |
| $10$ | $2.83$ | $1.6 \times 10^{-3}$ | $3.1 \times 10^{-1}$ |
| $12$ | $4.24$ | $5.8 \times 10^{-6}$ | $2.2 \times 10^{-3}$ |
| $14$ | $5.66$ | $3.0 \times 10^{-9}$ | $2.0 \times 10^{-6}$ |

길이를 $2$씩 늘릴 때마다 오차가 급격히 작아집니다. 상한은 수백 배 크지만, 필요한 $\ell$로 바꾸어 보면 차이는 $2$쯤입니다. 길이를 정하는 데는 쓸 만합니다.
:::

:::counterexample[벽에 닿은 뒤의 계산]
같은 묶음을 $\ell = 10$에서 계속 계산합니다. 중심은 $t = 2$에 끝에 닿습니다.

| $t$ | 참해가 구간 안에 있을 확률 | 벽이 있을 때의 오차 | 평균 위치 (벽) | 평균 위치 (주기) |
|---|---|---|---|---|
| $1$ | $1.000$ | $0.001$ | $5.00$ | $5.00$ |
| $1.5$ | $0.975$ | $0.158$ | $7.48$ | $7.00$ |
| $2$ | $0.500$ | $0.707$ | $8.73$ | $0.00$ |
| $3$ | $0.013$ | $0.994$ | $4.98$ | $-4.75$ |
| $4$ | $0.000$ | $1.000$ | $0.00$ | $0.00$ |

$t = 3$의 참해는 거의 모두 구간 밖에 있습니다. 벽이 있는 계산에서는 묶음이 되돌아오고, 주기 상자에서는 왼쪽 끝으로 들어옵니다. 두 계산 모두 제곱합은 $1$로 완벽하게 보존됩니다. 격자를 더 잘게 해도 이 표는 바뀌지 않습니다. 오차가 격자가 아니라 구간에서 왔기 때문입니다.
:::

:::example[갑자기 시작하는 흡수층과 천천히 시작하는 흡수층]
길이가 $4$인 층 뒤에 값이 $0$인 벽이 있고 층에 흡수 퍼텐셜 $-iw$가 있다고 합시다. 층에서 $w$의 적분을 $Q$로 고정하고, $w$가 상수일 때와 층의 시작점에서 잰 거리의 세제곱에 비례할 때 되비침의 크기 $|\mathsf{r}|$을 견줍니다.

| $Q$ | 상수, $k = 5$ | 세제곱, $k = 5$ | 상수, $k = 1$ | 세제곱, $k = 1$ |
|---|---|---|---|---|
| $5$ | $0.154$ | $0.139$ | $0.389$ | $0.203$ |
| $10$ | $0.0615$ | $0.0207$ | $0.521$ | $0.261$ |
| $20$ | $0.0972$ | $0.0006$ | $0.635$ | $0.323$ |
| $40$ | $0.181$ | $0.0001$ | $0.727$ | $0.383$ |
| $80$ | $0.302$ | $0.0002$ | $0.799$ | $0.441$ |

상수인 층에서는 흡수를 세게 할수록 오히려 더 되비칩니다. 천천히 시작하면 $k = 5$에서는 거의 사라집니다. 그러나 $k = 1$인 느린 파는 어느 쪽에서도 $20\%$ 넘게 되비칩니다. 파장이 층의 길이보다 길어서 파에게는 천천히 시작한 것이 아니기 때문입니다.
:::

:::counterexample[바깥에 상수 퍼텐셜이 있을 때의 투명 조건]
$x \ge \ell$에서 $V = c$가 $0$이 아닌 상수라고 합시다. $v(x, t) = e^{ict}u(x, t)$는 그곳에서 $V = 0$인 방정식을 만족하므로 (5)의 식은 $v$에 대하여 성립합니다. $u$로 되돌리면 적분 안에 $e^{-ic(t - \tau)}$이 더 붙습니다.
$$
\begin{aligned}
&\partial_xu(\ell, t) = -e^{-i\pi/4}\sqrt{\frac{2}{\pi}}\,e^{-ict} \\
&\quad \cdot \frac{d}{dt}\int_0^t\frac{e^{ic\tau}u(\ell, \tau)}{\sqrt{t - \tau}}\,d\tau
\end{aligned}
$$
(5)의 식을 그대로 쓰면 틀립니다. 바깥의 퍼텐셜이 상수도 아니면 이렇게 고칠 수도 없습니다.
:::

## 확인 질문

:::check[구간을 두 배로 늘리면 계산할 수 있는 시간도 두 배가 되는가?]
(2)의 조건으로 재면 적어도 두 배가 됩니다. 조건은 $\ell - 1 \ge |x_0| + |p|t + zs_t$입니다. $t$를 두 배로 하면 $|x_0|$은 그대로이고 $s_t$는 두 배 이하가 되므로 오른쪽은 두 배 이하입니다. $t$가 $s^2$보다 훨씬 크면 $s_t \approx t/s$이므로 필요한 길이는 대체로 $(|p| + z/s)t$입니다. 처음 폭 $s$가 작으면 $p = 0$이어도 $z/s$가 커서 빨리 끝에 닿습니다.
:::

:::check[계산 결과만 보고 파가 끝에 닿았는지 알 수 있는가?]
끝 가까운 층에서 계산한 값과 그 차분 몫의 제곱합을 걸음마다 재면 됩니다. (1)의 오른쪽에 나오는 것이 이 둘입니다. 그 값이 바라는 오차보다 훨씬 작은 동안에만 계산을 믿습니다. 또 $\ell$을 늘려 다시 계산해 답이 변하지 않는지 봅니다. 전체 제곱합의 보존은 아무것도 알려 주지 않습니다.
:::
