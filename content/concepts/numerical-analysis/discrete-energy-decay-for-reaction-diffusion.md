---
title: 에너지가 줄어드는 차분법
title_en: Discrete Energy Decay for Reaction-Diffusion Schemes
aliases: [반응확산 방정식의 이산 에너지, 차분 에너지의 감소, 앨런–칸 방정식의 차분법, 차분 정상해로의 수렴, discrete energy decay, energy stable scheme, energy stability, Allen–Cahn equation]
kind: theorem
field: numerical-analysis
msc: ["65M06", "65M12", "35K57"]
level: grad
summary: "반응확산 방정식의 에너지를 격자에서 적고, 확산은 음함수로 반응은 양함수로 푸는 차분법의 한 걸음마다 그 에너지가 얼마나 줄어드는지 증명한다. 처음 값의 범위가 지켜질 만큼 시각의 간격이 작으면 에너지도 저절로 줄어든다. 줄어드는 양에서 계산이 차분 정상해로 다가간다는 것을 얻는다."
requires: [implicit-explicit-scheme-for-reaction-diffusion, leapfrog-scheme, inner-product-space, norm-in-inner-product-space, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, monotonicity-of-the-integral, mean-value-theorem, extreme-value-theorem, finite-sum-of-reals, limit-of-sequence, monotone-convergence-theorem, terms-of-convergent-series-tend-to-zero, compact-metric-space-sequences, heine-borel-in-rn, convergence-and-completeness-of-rn, continuous-function, maximum-of-finite-set]
proof: full
sources:
  - ref: li-quan-xu-strang-splitting-allen-cahn
    loc: "1절 식 (1.5), (1.6), p.2; 2.2절 식 (2.5)–(2.11), p.7"
    checked: original
    note: "p.2 는 연속인 방정식의 에너지와 그 감소를 적고, 에너지의 감소가 계산이 믿을 만한지 보는 잣대로 자주 쓰인다고 적는다. 출처가 다루는 것은 스트랭 분할이고, 2.2절은 모양을 조금 바꾼 에너지가 줄어든다는 것을 보인다. 한 걸음의 차를 곱하고, 이차 형식의 차를 세 항으로 나누고, 반응의 쪽을 이차까지 전개하는 차례는 이 항목의 (1)의 증명과 같다. 출처의 반응항은 부호가 반대인 f(u) = u³ − u 이다. 음함수–양함수 차분법에 대한 (1)–(5)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J$, $\ell$, $h$, $k$, $\theta$, $n$, $A$, 두 끝의 조건, $[\alpha, \beta]^n$, 음함수–양함수 차분법과 그 한 걸음 $\Phi$, 완전 음함수 차분법, 순서 조건, 차분 정상해는 [[implicit-explicit-scheme-for-reaction-diffusion|확산은 음함수로, 반응은 양함수로 푸는 차분법]]의 것이다. $f : \mathbb{R} \to \mathbb{R}$는 연속이고
$$
F(s) = \int_0^s f(\sigma)\,d\sigma
$$
이다.

**격자 위의 크기.** $U, V \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
\langle U, V \rangle_h &= h\sum_j \omega_jU_jV_j, \\
\lVert U \rVert_h &= \sqrt{\langle U, U \rangle_h}
\end{aligned}
$$
로 둔다. $j$는 구하는 값의 번호를 모두 지나고, $\omega_j$는 거울 끝의 $j = 0$과 $j = J$에서 $\frac{1}{2}$, 그 밖에서는 $1$이다. 이것은 $\mathbb{R}^n$의 [[inner-product-space|내적]]과 그 노름이다. 또 $0 \le j \le J - 1$에서 $(\mathsf{D}U)_j = \frac{U_{j+1} - U_j}{h}$로 두고, 항이 $J$개인 두 열에 $\langle P, Q \rangle_{\mathsf{D}} = h\sum_{j=0}^{J-1}P_jQ_j$와 그 노름 $\lVert \cdot \rVert_{\mathsf{D}}$를 쓴다. 끝값이 $0$이면 [[leapfrog-scheme|파동방정식의 도약법]]의 기호와 같다.

**차분 에너지.** $U \in \mathbb{R}^n$의 **차분 에너지**(discrete energy)는
$$
\begin{aligned}
&E_h(U) = \frac{1}{2}\lVert \mathsf{D}U \rVert_{\mathsf{D}}^2 \\
&\qquad\quad - h\sum_j \omega_jF(U_j)
\end{aligned}
$$
이다. $\int_0^\ell \bigl( \frac{1}{2}(\partial_xu)^2 - F(u) \bigr)dx$를 격자에서 적은 것이다.

$\alpha \le \beta$이고 $\Lambda_0, L \ge 0$은 $\alpha \le s \le t \le \beta$일 때
$$
\begin{aligned}
&-\Lambda_0(t - s) \le f(t) - f(s) \\
&\qquad \le L(t - s)
\end{aligned}
$$
를 만족하는 실수라 하자. $f$가 미분가능하고 $[\alpha, \beta]$에서 $-\Lambda_0 \le f' \le L$이면 그렇다. 다음이 성립한다.

1. (**한 걸음에 줄어드는 양**) $U$와 $U' = \Phi(U)$가 모두 $[\alpha, \beta]^n$에 들고 $d = U' - U$이면
   $$
   \begin{aligned}
   &E_h(U') - E_h(U) \\
   &\quad \le -\Bigl( \frac{1}{k} - \frac{\Lambda_0}{2} \Bigr)\lVert d \rVert_h^2 \\
   &\qquad - \Bigl( \theta - \frac{1}{2} \Bigr)\lVert \mathsf{D}d \rVert_{\mathsf{D}}^2
   \end{aligned}
   $$
   이다. 따라서 다음 수를 $\gamma$라 하면 $E_h(U') - E_h(U) \le -\gamma\lVert d \rVert_h^2$이다.
   - $\theta \ge \frac{1}{2}$이면 $\gamma = \dfrac{1}{k} - \dfrac{\Lambda_0}{2}$.
   - $\theta < \frac{1}{2}$이면 $\gamma = \dfrac{1}{k} - \dfrac{\Lambda_0}{2} - \dfrac{2(1 - 2\theta)}{h^2}$.

   특히 $\gamma \ge 0$이면 에너지는 늘지 않는다. $\theta \ge \frac{1}{2}$이면 이 조건은 $k\Lambda_0 \le 2$이고 $h$와 상관이 없다.
2. (**범위가 지켜지면 에너지도 줄어든다**)
   - (i) $k\bigl( \frac{2(1 - \theta)}{h^2} + \Lambda_0 \bigr) \le 1$이고 $f(\alpha) \ge 0 \ge f(\beta)$이며, 끝값이 $0$이면 $\alpha \le 0 \le \beta$라 하자. $U^0 \in [\alpha, \beta]^n$이면 모든 $m$에서 $U^m \in [\alpha, \beta]^n$이고 $E_h(U^{m+1}) \le E_h(U^m)$이다.
   - (ii) $f(s) = s - s^3$이고 $\theta = 1$이라 하자. 모든 성분의 절댓값이 $1$ 이하인 $U^0$에서 시작하면, $k \le \frac{1}{2}$일 때 모든 $U^m$이 그러하고 에너지는 늘지 않는다. $k \le 1$이면 $U^m$과 $U^{m+1}$의 성분의 절댓값이 모두 $1$ 이하인 걸음마다 에너지가 늘지 않는다.
3. (**완전 음함수 차분법**) $U, U' \in [\alpha, \beta]^n$이 $\bigl( I + \frac{k}{h^2}A \bigr)U' - kf(U') = U$를 만족하고 $d = U' - U$이면
   $$
   \begin{aligned}
   &E_h(U') - E_h(U) \\
   &\quad \le -\Bigl( \frac{1}{k} - \frac{L}{2} \Bigr)\lVert d \rVert_h^2 \\
   &\qquad - \frac{1}{2}\lVert \mathsf{D}d \rVert_{\mathsf{D}}^2
   \end{aligned}
   $$
   이다. 따라서 $kL \le 2$이면 에너지는 늘지 않는다.
4. (**차분 정상해로 다가간다**) $U^0, U^1, U^2, \dots$가 모두 $[\alpha, \beta]^n$에 드는 음함수–양함수 차분법의 값이고 (1)의 $\gamma$가 양수라 하자. 또는 모두 $[\alpha, \beta]^n$에 드는 완전 음함수 차분법의 값이고 $\gamma = \frac{1}{k} - \frac{L}{2}$이 양수라 하자.
   - (i) 모든 자연수 $m$에서
     $$
     \begin{aligned}
     &\sum_{i=0}^{m-1}\lVert U^{i+1} - U^i \rVert_h^2 \\
     &\quad \le \frac{E_h(U^0) - E_h(U^m)}{\gamma}
     \end{aligned}
     $$
     이고, $m \to \infty$일 때 $U^{m+1} - U^m \to 0$이다.
   - (ii) $(U^m)$의 수렴하는 부분수열의 극한은 모두 $[\alpha, \beta]^n$에 드는 차분 정상해이고, 그런 부분수열은 적어도 하나 있다.
   - (iii) $[\alpha, \beta]^n$에 드는 차분 정상해가 유한 개이면 $(U^m)$은 그 가운데 하나로 수렴한다.
5. (**부분합**) 모든 $U, V \in \mathbb{R}^n$에서 $\langle AU, V \rangle_h = h^2\langle \mathsf{D}U, \mathsf{D}V \rangle_{\mathsf{D}}$이고 $\lVert \mathsf{D}U \rVert_{\mathsf{D}} \le \frac{2}{h}\lVert U \rVert_h$이다.
:::

:::english
The quantities $J$, $\ell$, $h$, $k$, $\theta$, $n$, $A$, the two end conditions, $[\alpha, \beta]^n$, the implicit-explicit scheme with its one-step map $\Phi$, the fully implicit scheme, the monotonicity condition and discrete steady states are those of the entry on the implicit-explicit scheme. Let $f : \mathbb{R} \to \mathbb{R}$ be continuous and $F(s) = \int_0^s f(\sigma)\,d\sigma$.

**Sizes on the grid.** For $U, V \in \mathbb{R}^n$ put $\langle U, V \rangle_h = h\sum_j \omega_jU_jV_j$ and $\lVert U \rVert_h = \sqrt{\langle U, U \rangle_h}$. Here $j$ runs over the numbers of the unknowns, and $\omega_j$ is $\frac{1}{2}$ for $j = 0$ and $j = J$ with mirror ends and $1$ otherwise. This is an inner product on $\mathbb{R}^n$ and its norm. For $0 \le j \le J - 1$ put $(\mathsf{D}U)_j = (U_{j+1} - U_j)/h$, and for two lists with $J$ terms put $\langle P, Q \rangle_{\mathsf{D}} = h\sum_{j=0}^{J-1}P_jQ_j$, with norm $\lVert \cdot \rVert_{\mathsf{D}}$. For zero ends the notation agrees with that of the entry on the leapfrog scheme.

**Discrete energy.** The **discrete energy** of $U \in \mathbb{R}^n$ is
$$
\begin{aligned}
&E_h(U) = \frac{1}{2}\lVert \mathsf{D}U \rVert_{\mathsf{D}}^2 \\
&\qquad\quad - h\sum_j \omega_jF(U_j).
\end{aligned}
$$
It is $\int_0^\ell \bigl( \frac{1}{2}(\partial_xu)^2 - F(u) \bigr)dx$ written on the grid.

Let $\alpha \le \beta$ and let $\Lambda_0, L \ge 0$ be real numbers with $-\Lambda_0(t - s) \le f(t) - f(s) \le L(t - s)$ whenever $\alpha \le s \le t \le \beta$; this is so if $f$ is differentiable and $-\Lambda_0 \le f' \le L$ on $[\alpha, \beta]$. The following hold.

1. (**Decrease in one step**) If $U$ and $U' = \Phi(U)$ both lie in $[\alpha, \beta]^n$ and $d = U' - U$, then
   $$
   \begin{aligned}
   &E_h(U') - E_h(U) \\
   &\quad \le -\Bigl( \frac{1}{k} - \frac{\Lambda_0}{2} \Bigr)\lVert d \rVert_h^2 \\
   &\qquad - \Bigl( \theta - \frac{1}{2} \Bigr)\lVert \mathsf{D}d \rVert_{\mathsf{D}}^2.
   \end{aligned}
   $$
   Hence $E_h(U') - E_h(U) \le -\gamma\lVert d \rVert_h^2$ with the following $\gamma$.
   - $\gamma = \dfrac{1}{k} - \dfrac{\Lambda_0}{2}$ if $\theta \ge \frac{1}{2}$.
   - $\gamma = \dfrac{1}{k} - \dfrac{\Lambda_0}{2} - \dfrac{2(1 - 2\theta)}{h^2}$ if $\theta < \frac{1}{2}$.

   In particular, if $\gamma \ge 0$, the energy does not increase. If $\theta \ge \frac{1}{2}$, this condition is $k\Lambda_0 \le 2$ and does not involve $h$.
2. (**If the range is kept, the energy decreases too**)
   - (i) Let $k\bigl( \frac{2(1 - \theta)}{h^2} + \Lambda_0 \bigr) \le 1$ and $f(\alpha) \ge 0 \ge f(\beta)$, and for zero ends $\alpha \le 0 \le \beta$. If $U^0 \in [\alpha, \beta]^n$, then $U^m \in [\alpha, \beta]^n$ and $E_h(U^{m+1}) \le E_h(U^m)$ for all $m$.
   - (ii) Let $f(s) = s - s^3$ and $\theta = 1$. Starting from $U^0$ all of whose components have absolute value at most $1$, if $k \le \frac{1}{2}$, then all $U^m$ have the same property and the energy does not increase. If $k \le 1$, the energy does not increase in any step for which all components of $U^m$ and $U^{m+1}$ have absolute value at most $1$.
3. (**The fully implicit scheme**) If $U, U' \in [\alpha, \beta]^n$ satisfy $\bigl( I + \frac{k}{h^2}A \bigr)U' - kf(U') = U$ and $d = U' - U$, then
   $$
   \begin{aligned}
   &E_h(U') - E_h(U) \\
   &\quad \le -\Bigl( \frac{1}{k} - \frac{L}{2} \Bigr)\lVert d \rVert_h^2 \\
   &\qquad - \frac{1}{2}\lVert \mathsf{D}d \rVert_{\mathsf{D}}^2.
   \end{aligned}
   $$
   Hence the energy does not increase if $kL \le 2$.
4. (**Approach to discrete steady states**) Let $U^0, U^1, U^2, \dots$ be values of the implicit-explicit scheme, all in $[\alpha, \beta]^n$, with the $\gamma$ of (1) positive; or values of the fully implicit scheme, all in $[\alpha, \beta]^n$, with $\gamma = \frac{1}{k} - \frac{L}{2}$ positive.
   - (i) For every natural number $m$
     $$
     \begin{aligned}
     &\sum_{i=0}^{m-1}\lVert U^{i+1} - U^i \rVert_h^2 \\
     &\quad \le \frac{E_h(U^0) - E_h(U^m)}{\gamma},
     \end{aligned}
     $$
     and $U^{m+1} - U^m \to 0$ as $m \to \infty$.
   - (ii) The limit of every convergent subsequence of $(U^m)$ is a discrete steady state in $[\alpha, \beta]^n$, and there is at least one such subsequence.
   - (iii) If $[\alpha, \beta]^n$ contains only finitely many discrete steady states, $(U^m)$ converges to one of them.
5. (**Summation by parts**) For all $U, V \in \mathbb{R}^n$ we have $\langle AU, V \rangle_h = h^2\langle \mathsf{D}U, \mathsf{D}V \rangle_{\mathsf{D}}$ and $\lVert \mathsf{D}U \rVert_{\mathsf{D}} \le \frac{2}{h}\lVert U \rVert_h$.
:::

## 직관

방정식 $\partial_tu = \partial_x^2u + f(u)$에 $\partial_tu$를 곱해 적분하면 끝의 조건 아래에서 $\int \bigl( \frac{1}{2}(\partial_xu)^2 - F(u) \bigr)dx$가 $\int (\partial_tu)^2dx$의 빠르기로 줄어드는 것을 형식적으로 볼 수 있습니다. 공이 언덕을 굴러 내려가다 골짜기에서 멈추는 것에 견줄 수 있습니다. 높이가 에너지이고, 기울기가 $0$인 곳이 정상해입니다.

계산에서도 같은 일이 일어나야 믿을 수 있습니다. 걸음이 너무 크면 골짜기를 건너뛰어 반대편 비탈의 더 높은 곳에 내릴 수 있습니다. (1)은 얼마나 큰 걸음까지 괜찮은지를 말합니다. 확산의 쪽은 $\theta \ge \frac{1}{2}$이면 아무리 크게 가도 에너지를 늘리지 않습니다. 반응의 쪽은 앞 시각의 기울기 $f(U)$를 걸음 내내 믿고 가므로, 기울기가 그사이에 얼마나 바뀌는지를 나타내는 $\Lambda_0$이 조건에 들어옵니다.

(2)의 (i)은 조건을 하나만 확인하면 된다는 뜻입니다. 값의 범위를 지키는 조건이 에너지를 줄이는 조건보다 엄합니다.

(4)는 "오래 계산해서 멈춘 값"에 뜻을 줍니다. 한없이 줄어들 수 없는 양이 걸음의 제곱만큼씩 줄어드니 걸음은 $0$으로 갑니다. 걸음이 $0$으로 간다는 것만으로는 한 곳에 멈춘다고 할 수 없습니다. 점점 느리게 떠돌 수도 있기 때문입니다. 멈출 수 있는 곳이 서로 떨어진 유한 개의 점이면 그럴 수 없다는 것이 (iii)입니다.

## 증명

:::idea
한 걸음의 식에 $U' - U$를 곱해 더한다. 이차식인 확산의 쪽은 정확히 계산되고, 반응의 쪽은 $F$의 증가량을 $f(U)$로 어림한 오차만 남는다.
:::

:::hint
$\theta U' + (1 - \theta)U = \frac{1}{2}(U' + U) + (\theta - \frac{1}{2})(U' - U)$로 적어 보라.
:::

:::hint
$F(b) - F(a) - f(a)(b - a)$를 $f(s) - f(a)$의 적분으로 적어 보라. $b < a$인 경우도 따로 본다.
:::

:::proof
$D_j = U_{j+1} - U_j$로 쓴다. $F$는 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 미분가능하고 $F' = f$이다.

**(5).** $1 \le j \le J - 1$이면 $(AU)_j = D_{j-1} - D_j$이다. 끝값이 $0$이면 $V_0 = V_J = 0$이므로
$$
\begin{aligned}
&\sum_{j=1}^{J-1}(D_{j-1} - D_j)V_j \\
&\quad = \sum_{j=0}^{J-1}D_j(V_{j+1} - V_j)
\end{aligned}
$$
이다. 거울 끝이면 $\frac{1}{2}(AU)_0 = U_0 - U_1 = -D_0$이고 $\frac{1}{2}(AU)_J = U_J - U_{J-1} = D_{J-1}$이므로, $j = 0$과 $j = J$의 항 $-D_0V_0$과 $D_{J-1}V_J$가 더해져 역시 오른쪽의 합이 된다. 양쪽에 $h$를 곱하면 오른쪽은 $h \cdot h^2\sum(\mathsf{D}U)_j(\mathsf{D}V)_j$이므로 첫 식이 나온다.

$D_j^2 \le 2U_{j+1}^2 + 2U_j^2$을 $0 \le j \le J - 1$에서 더하면 $0 < j < J$인 $U_j^2$은 $4$번, $U_0^2$과 $U_J^2$은 $2$번 나온다. 끝값이 $0$이면 뒤의 둘은 $0$이고, 거울 끝이면 $2 = 4\omega_0 = 4\omega_J$이다. 따라서 $\sum D_j^2 \le 4\sum_j \omega_jU_j^2$이고, $h^{-1}$을 곱하면 $\lVert \mathsf{D}U \rVert_{\mathsf{D}}^2 \le \frac{4}{h^2}\lVert U \rVert_h^2$이다.

**반응의 어림.** $a, b \in [\alpha, \beta]$이면
$$
\begin{aligned}
&F(b) - F(a) - f(a)(b - a) \\
&\quad \ge -\frac{\Lambda_0}{2}(b - a)^2, \\
&f(b)(b - a) - \bigl( F(b) - F(a) \bigr) \\
&\quad \le \frac{L}{2}(b - a)^2
\end{aligned}
$$
이다. 첫 부등식을 (가), 둘째 부등식을 (나)라 하자. $a < b$이면 (가)의 왼쪽은 $\int_a^b (f(s) - f(a))ds$이고 $f(s) - f(a) \ge -\Lambda_0(s - a)$이므로 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)에서 나온다. $b < a$이면 왼쪽은 $\int_b^a (f(a) - f(s))ds$이고 $f(a) - f(s) \ge -\Lambda_0(a - s)$이므로 나온다. (나)의 왼쪽은 $a < b$이면 $\int_a^b (f(b) - f(s))ds \le \int_a^b L(b - s)ds$이고, $b < a$이면 $\int_b^a (f(s) - f(b))ds \le \int_b^a L(s - b)ds$이다. $a = b$이면 두 부등식의 양쪽은 모두 $0$이다.

**(1).** 한 걸음의 식을 $k$로 나누어 정리하면
$$
\begin{aligned}
&\frac{1}{k}d + \frac{1}{h^2}A\bigl( \theta U' + (1 - \theta)U \bigr) \\
&\quad = f(U)
\end{aligned}
$$
이다. 이 식과 $d$의 내적 $\langle \cdot, \cdot \rangle_h$를 잡는다.
$$
\begin{aligned}
&\theta U' + (1 - \theta)U \\
&\quad = \tfrac{1}{2}(U' + U) + \bigl( \theta - \tfrac{1}{2} \bigr)d
\end{aligned}
$$
이므로 (5)에 의해
$$
\begin{aligned}
&\frac{1}{k}\lVert d \rVert_h^2 + \frac{1}{2}\lVert \mathsf{D}U' \rVert_{\mathsf{D}}^2 - \frac{1}{2}\lVert \mathsf{D}U \rVert_{\mathsf{D}}^2 \\
&\quad + \Bigl( \theta - \frac{1}{2} \Bigr)\lVert \mathsf{D}d \rVert_{\mathsf{D}}^2 \\
&= \langle f(U), d \rangle_h
\end{aligned}
$$
이다. 여기서 $\langle \mathsf{D}(U' + U), \mathsf{D}(U' - U) \rangle_{\mathsf{D}} = \lVert \mathsf{D}U' \rVert_{\mathsf{D}}^2 - \lVert \mathsf{D}U \rVert_{\mathsf{D}}^2$을 썼다. (가)를 $a = U_j$, $b = U_j'$으로 쓰고 $h\omega_j$를 곱해 더하면
$$
\begin{aligned}
&\langle f(U), d \rangle_h \\
&\ \le h\sum_j \omega_j\bigl( F(U_j') - F(U_j) \bigr) \\
&\quad + \frac{\Lambda_0}{2}\lVert d \rVert_h^2
\end{aligned}
$$
이다. 두 식을 합치면 첫 부등식이다. $\theta \ge \frac{1}{2}$이면 마지막 항은 $0$ 이하이다. $\theta < \frac{1}{2}$이면 (5)에 의해 그 항은 $\bigl( \frac{1}{2} - \theta \bigr)\frac{4}{h^2}\lVert d \rVert_h^2 = \frac{2(1 - 2\theta)}{h^2}\lVert d \rVert_h^2$ 이하이다.

**(2).** (i) 차분법 항목의 (2)의 (iii)과 (3)에 의해 모든 $U^m$은 $[\alpha, \beta]^n$에 든다. $\theta \ge \frac{1}{2}$이면 $k\Lambda_0 \le 1$이므로 $\gamma > 0$이다. $\theta < \frac{1}{2}$이면 $1 - 2\theta \le 1 - \theta$이고 $\frac{\Lambda_0}{2} \le \Lambda_0$이므로
$$
\gamma \ge \frac{1}{k} - \frac{2(1 - \theta)}{h^2} - \Lambda_0 \ge 0
$$
이다. 어느 경우든 (1)에 의해 에너지는 늘지 않는다.

(ii) $[-1, 1]$에서 $f'(s) = 1 - 3s^2 \ge -2$이므로 [[mean-value-theorem|평균값 정리]]에 의해 $\Lambda_0 = 2$로 둘 수 있다. $f(-1) = f(1) = 0$이다. $k \le \frac{1}{2}$이면 $k\Lambda_0 \le 1$이므로 (i)을 쓰고, $k \le 1$이면 $k\Lambda_0 \le 2$이므로 (1)을 쓴다.

**(3).** $\frac{1}{k}d + \frac{1}{h^2}AU' = f(U')$과 $d$의 내적을 잡는다. $U' = \frac{1}{2}(U' + U) + \frac{1}{2}d$이므로 (1)에서처럼
$$
\begin{aligned}
&\frac{1}{k}\lVert d \rVert_h^2 + \frac{1}{2}\lVert \mathsf{D}U' \rVert_{\mathsf{D}}^2 - \frac{1}{2}\lVert \mathsf{D}U \rVert_{\mathsf{D}}^2 \\
&\quad + \frac{1}{2}\lVert \mathsf{D}d \rVert_{\mathsf{D}}^2 = \langle f(U'), d \rangle_h
\end{aligned}
$$
이다. (나)를 $a = U_j$, $b = U_j'$으로 써서 더하면 오른쪽은 $h\sum_j \omega_j(F(U_j') - F(U_j)) + \frac{L}{2}\lVert d \rVert_h^2$ 이하이다.

**(4).** (i) (1)이나 (3)에 의해 $\gamma\lVert U^{i+1} - U^i \rVert_h^2 \le E_h(U^i) - E_h(U^{i+1})$이고, $i = 0, \dots, m - 1$에서 더하면 부등식이 나온다. $F$는 연속이므로 [[extreme-value-theorem|최대·최소 정리]]에 의해 $[\alpha, \beta]$에서 어떤 실수 $M$ 이하이고($\alpha = \beta$이면 $M = F(\alpha)$), $h\sum_j \omega_j \le \ell$이므로 $E_h(U^m) \ge -\ell|M|$이다. 따라서 왼쪽의 합은 위로 유계이고 단조증가이므로 $m$에 대하여 수렴하며, [[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항]]은 $0$으로 가므로 $\lVert U^{m+1} - U^m \rVert_h \to 0$이다. $\omega_j \ge \frac{1}{2}$이므로 성분마다 $0$으로 간다.

(ii) $[\alpha, \beta]^n$은 닫혀 있고 유계이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다. [[compact-metric-space-sequences|콤팩트 거리공간의 수열]]의 (3)에 의해 $(U^m)$은 $[\alpha, \beta]^n$의 점으로 수렴하는 부분수열을 갖는다. 어느 부분수열 $U^{m_i}$가 $U^\ast$로 수렴한다고 하자. $[\alpha, \beta]^n$이 닫혀 있으므로 $U^\ast$는 거기에 든다. (i)에 의해 $d^{m_i} = U^{m_i+1} - U^{m_i} \to 0$이고 $U^{m_i+1} \to U^\ast$이다. (1)의 증명의 첫 식에 $U = U^{m_i}$를, 완전 음함수 차분법이면 (3)의 증명의 첫 식에 $U' = U^{m_i+1}$을 넣고 극한을 잡으면, $f$가 연속이므로 $\frac{1}{h^2}AU^\ast = f(U^\ast)$이다.

(iii) 차분 정상해의 유한집합을 $S$라 하자. (ii)에 의해 $S$는 공집합이 아니다. 양수 $\varepsilon$마다 번호 $m_\varepsilon$이 있어 $m \ge m_\varepsilon$이면 $U^m$에서 $S$의 어떤 점까지의 거리가 $\varepsilon$보다 작다. 그렇지 않으면 $S$의 모든 점에서 $\varepsilon$ 이상 떨어진 항이 무한히 많고, 그 항들로 된 부분수열에 콤팩트성을 쓰면 $S$의 모든 점에서 $\varepsilon$ 이상 떨어진 극한이 나와 (ii)에 어긋난다.

$S$의 원소가 하나이면 이것이 결론이다. 둘 이상이면 서로 다른 두 점 사이의 거리 가운데 가장 작은 것을 $\rho$라 하고 $0 < \varepsilon \le \frac{\rho}{3}$이라 하자. (i)에 의해 $m_\varepsilon$을 키워 $m \ge m_\varepsilon$이면 $U^{m+1}$과 $U^m$의 거리도 $\frac{\rho}{3}$보다 작게 한다. $U^m$이 $p \in S$에서, $U^{m+1}$이 $p' \in S$에서 $\varepsilon$보다 가까우면 $p$와 $p'$의 거리는 $\rho$보다 작으므로 $p = p'$이다. 귀납으로 $m \ge m_\varepsilon$인 모든 $U^m$은 같은 점 $p$에서 $\varepsilon$보다 가깝다. 더 작은 $\varepsilon$을 써도 충분히 뒤의 항들은 $p$에서 $\frac{\rho}{3}$보다 가까우므로 나오는 점은 같은 $p$이다. 따라서 $U^m \to p$이다.
:::

## 예시와 반례

:::example[값이 하나뿐인 격자에서 끝까지 풀기]
$f(s) = s - s^3$, 끝값이 $0$, $\ell = 4$, $J = 2$, $\theta = 1$, $k = \frac{1}{2}$이라 합시다. $h = 2$이고 구하는 값은 가운데의 $u$ 하나이며 $A$는 성분이 $2$인 $1 \times 1$ 행렬입니다. 한 걸음은
$$
\frac{5}{4}u' = u + \frac{1}{2}(u - u^3)
$$
입니다. 에너지는 $\frac{1}{2} \cdot 2 \cdot 2 \cdot \frac{u^2}{4} - 2\bigl( \frac{u^2}{2} - \frac{u^4}{4} \bigr) = \frac{u^4 - u^2}{2}$입니다.

$u = 0.5$이면 $u' = 0.55$이고 에너지는 $-0.09375$에서 약 $-0.10550$으로 줄어듭니다. 줄어든 양 $0.01175$는 (1)이 보장하는 양 $\lVert d \rVert_h^2 + \frac{1}{2}\lVert \mathsf{D}d \rVert_{\mathsf{D}}^2 = 0.005 + 0.00125$보다 큽니다.

차분 정상해는 $2u = 4(u - u^3)$의 해 $0$, $\pm\frac{1}{\sqrt{2}}$입니다. 유한 개이므로 (4)의 (iii)에 의해 계산은 그 가운데 하나로 수렴합니다. 에너지는 $-0.09375$ 이하로 남으므로 에너지가 $0$인 $0$은 아닙니다. $k\Lambda_0 = 1$이므로 순서 조건이 성립하고, $0 \le u$이면 $0 \le u'$이므로 음수인 정상해도 아닙니다. 따라서 극한은 $\frac{1}{\sqrt{2}}$이고 에너지는 $-\frac{1}{8}$로 갑니다.
:::

:::example[경계면이 있는 처음 값]
$f(s) = s - s^3$, 거울 끝, $\ell = 10$, $J = 20$이라 하고 $U^0_j = 0.3\cos\frac{\pi x_j}{10} + 0.1\cos\frac{3\pi x_j}{10}$에서 시작합니다. 시각 $t$에서의 차분 에너지는 다음과 같습니다.

| $t$ | $\theta = 1$, $k = 0.5$ | $\theta = 1$, $k = 0.1$ |
|---|---|---|
| $0$ | $-0.19160$ | $-0.19160$ |
| $1$ | $-0.58553$ | $-0.66312$ |
| $2$ | $-1.17569$ | $-1.28274$ |
| $5$ | $-1.56058$ | $-1.56106$ |
| $10$ | $-1.56120$ | $-1.56120$ |

두 계산은 도중에는 다르지만 끝의 값은 표에 적은 자리까지 같습니다. 왼쪽은 $1$, 오른쪽은 $-1$에 가까운 모양에서 멈춘 것입니다. 모든 성분이 $1$인 벡터의 에너지는 $-2.5$로 더 낮습니다. 에너지가 줄어든다고 해서 가장 낮은 곳까지 가는 것은 아닙니다.
:::

:::counterexample[간격이 조금 크면 에너지가 늘어난다]
$f(s) = s - s^3$, $\theta = 1$, 거울 끝이고 $k = 1.2$라 합시다. 모든 성분이 $0.9$인 벡터의 한 걸음 뒤는 모든 성분이 $0.9 + 1.2(0.9 - 0.729) = 1.1052$입니다. 에너지는 $-\ell F(u)$이므로 약 $-0.2410\,\ell$에서 $-0.2377\,\ell$로 늘어납니다.

(1)에 어긋나지 않습니다. $0.9$와 $1.1052$를 모두 품는 구간에서는 $f'(1.1052) < -2.6$이므로 $\Lambda_0 > 2.6$이어야 하고 $k\Lambda_0 > 2$입니다.
:::

:::counterexample[양함수로 푼 확산이 에너지를 키운다]
두 번째 예시의 처음 값을 $\theta = 0$으로 풀면 $h = \frac{1}{2}$이므로 (1)의 $\gamma$는 $\frac{1}{k} - 1 - 8$입니다. $k = \frac{1}{9}$이면 $\gamma = 0$이고, 계산한 에너지는 줄어들어 $-1.56120$에서 멈춥니다. $k = 0.13$이면 $t = 5$쯤에는 $-1.56113$까지 줄었다가 다시 늘어 $t = 10$쯤에는 $-1.3888$이 되고, 그 뒤 값이 한없이 커집니다.
:::

## 확인 질문

:::check[$f(s) = s(1 - s)$이고 범위가 $[0, 1]$이면, $\theta = 1$인 방법과 완전 음함수 차분법에서 에너지가 늘지 않는다고 (1)과 (3)이 보장하는 $k$는 각각 얼마까지입니까?]
$f'(s) = 1 - 2s$이므로 $\Lambda_0 = L = 1$입니다. 둘 다 $k \le 2$입니다. 다만 이것은 두 값이 모두 $[0, 1]^n$에 든다는 것을 가정한 말입니다. 범위가 지켜진다는 보장은 $\theta = 1$이면 $k \le 1$에서, 완전 음함수이면 $k < 1$에서 얻습니다.
:::

:::check[$f = 0$, $\theta = 0$, $k = \frac{h^2}{2}$이고 거울 끝이면 $\gamma$는 얼마입니까? 이때 (4)의 결론이 성립합니까?]
$\Lambda_0 = 0$이므로 $\gamma = \frac{2}{h^2} - \frac{2}{h^2} = 0$이고 (4)를 쓸 수 없습니다. 실제로 $U_j = (-1)^j$에서 시작하면 $AU = 4U$이고 $U' = U - \frac{1}{2} \cdot 4U = -U$입니다. 에너지는 그대로이고 값은 $U$와 $-U$를 끝없이 오갑니다.
:::
