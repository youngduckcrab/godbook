---
title: 퍼져 나가는 파동의 크기
title_en: The Size of Spreading Waves
aliases: [파동의 감쇠, 파동이 작아지는 빠르기, 파동의 점별 어림, decay of waves, pointwise decay for the wave equation]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35B40", "35B45"]
level: grad
summary: 공 안에서 출발한 파동의 가장 큰 값이 시간이 흐르면서 얼마나 빨리 작아지는지를 잰다. 3차원에서는 시각에 반비례하고 2차원에서는 시각의 제곱근에 반비례하며 1차원에서는 줄어들지 않는다. 앞의 두 빠르기는 더 좋게 할 수 없다.
requires: [kirchhoff-formula-for-the-wave-equation, wave-equation-in-the-plane, huygens-principle, dalembert-formula, radial-waves, wave-equation-in-several-dimensions, finite-propagation-speed-of-waves, spherical-mean-in-rn, polar-coordinates-in-rn, integral-on-an-open-set, volume-of-the-n-ball, cauchy-schwarz-inequality, change-of-variables, open-ball, norm-in-inner-product-space, standard-inner-product]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Higher Odd Dimensional Spaces 절의 n = 3 의 식 wave_equ_Rn.tex:862–871, Even Dimensional Space 절의 n = 2 의 식 1058–1067"
    checked: original
    note: "어림에 쓰는 두 공식이 출처의 것이다. 크기의 어림 (1)–(3)과 그 차수를 더 좋게 할 수 없다는 (4)의 증명은 이 사이트에서 썼다."
  - ref: miao-zheng-nonlinear-wave-dynamics
    loc: "1.1절, Lemma 1.4, Lemma 1.5 (p.4)"
    checked: original
    note: "Lemma 1.4 는 d 차원에서 처음 속도의 몫을 절댓값의 q 제곱의 적분으로 잰 크기가 |t|^{−(d−1)(1/2−1/q)} 의 빠르기로 작아진다고 적고, q = ∞ 는 d 가 홀수일 때만 진술한다. Lemma 1.5 는 주파수를 한 범위로 잘랐을 때 가장 큰 값이 |t|^{−(d−1)/2} 의 빠르기로 작아진다는 것이다. 이 빠르기는 d = 3 과 d = 2 에서 (1)과 (2)의 빠르기와 같고, 어림에 쓰는 자료의 크기는 다르다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.7.8절 Generalization: damping (p.167)"
    checked: original
    note: "2차원과 3차원에서는 에너지가 퍼지므로 보존 법칙 때문에 진폭이 작아져야 하고 1차원에서는 그렇지 않다고 말로 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 $1$, $2$, $3$ 가운데 하나이고 $c$와 $R$는 양의 실수이다. $u$는 $\mathbb{R}^n \times [0, \infty)$에서 파동방정식 $\partial_t\partial_tu = c^2\operatorname{lap} u$의 [[wave-equation-in-several-dimensions|해]]이고, 초깃값 $f$, $g$는 $\lVert x \rVert > R$인 모든 $x$에서 $0$이라 하자. $f$는 연속미분가능하고 $g$는 연속이므로, 모든 $y \in \mathbb{R}^n$에서
$$
\begin{gathered}
|f(y)| \le K, \quad \lVert \operatorname{grad} f(y) \rVert \le L, \\
|g(y)| \le N
\end{gathered}
$$
인 $0$ 이상의 실수 $K$, $L$, $N$이 있다. $\mathsf{m}$은 [[spherical-mean-in-rn|구면 위의 평균]], $B(x, r)$와 $C(x, r)$는 [[open-ball|열린 공과 닫힌 공]]이다.

1. (**세 차원**) $n = 3$이라 하자.
   - (i) $\varphi : \mathbb{R}^3 \to \mathbb{R}$가 연속이고 $\lVert y \rVert > R$에서 $0$이며 모든 $y$에서 $|\varphi(y)| \le Q$이면, 모든 $x \in \mathbb{R}^3$과 $r \ge R$에서
     $$
     \bigl|\mathsf{m}\bigl(\varphi(x + r\omega)\bigr)\bigr| \le \frac{R^2}{2r^2}\,Q
     $$
     이다.
   - (ii) $ct \ge R$인 모든 $t$와 모든 $x$에서
     $$
     \begin{aligned}
     |u(x, t)| &\le \frac{R^2}{2c^2t^2}\,K + \frac{R^2}{2ct}\,L \\
     &\quad + \frac{R^2}{2c^2t}\,N
     \end{aligned}
     $$
     이다.
2. (**두 차원**) $n = 2$라 하자.
   - (i) 모든 $t > 0$과 모든 $x \in \mathbb{R}^2$에서
     $$
     \begin{aligned}
     &|u(x, t)| \le 2\sqrt2\,\Bigl(\frac{R}{ct}\Bigr)^{3/2} \\
     &\quad \cdot (K + ctL + tN)
     \end{aligned}
     $$
     이다. 따라서 $R$, $c$, $K$, $L$, $N$만으로 정해지는 $C$가 있어 $ct \ge R$이면 $|u(x, t)| \le Ct^{-1/2}$이다.
   - (ii) (한곳에서는 더 빨리) $\rho \ge 0$이고 $\lVert x \rVert \le \rho$이며 $ct \ge 2(\rho + R)$이면
     $$
     \begin{aligned}
     &|u(x, t)| \le \frac{R^2}{\sqrt3\,c^2t^2} \\
     &\quad \cdot (K + ctL + tN)
     \end{aligned}
     $$
     이다.
3. (**한 차원**) $n = 1$이면 $ct \ge |x| + R$인 모든 $(x, t)$에서 $u(x, t) = \frac{1}{2c}\int g$이다. $\int g \ne 0$이면 이 값은 시간이 흘러도 작아지지 않는다.
4. (**더 좋게 할 수 없다**) $R = 1$, $f = 0$이고 $s_+ = \max(s, 0)$으로 써서 $g(x) = (1 - \lVert x \rVert^2)_+^3$이라 하자.
   - (i) $n = 3$이면 $ct > 1$일 때 $\lVert x \rVert = ct$인 $x$에서 $u(x, t) = \frac{1}{16c^2t}$이고, 모든 $x$에서
     $$
     0 \le u(x, t) \le \frac{1}{16c(ct - 1)}
     $$
     이다. 따라서 $x$가 $\mathbb{R}^3$을 움직일 때의 $t\,|u(x, t)|$의 상한은 $t \to \infty$일 때 $\frac{1}{16c^2}$로 수렴한다.
   - (ii) $n = 2$이면 $ct \ge 1$일 때 $\lVert x \rVert = ct$인 $x$에서
     $$
     u(x, t) \ge \frac{27}{2048\,c\sqrt{ct}}
     $$
     이다.
:::

:::english
Let $n$ be $1$, $2$ or $3$, let $c, R > 0$, and let $u$ be a solution of the wave equation on $\mathbb{R}^n \times [0, \infty)$ whose initial data $f$, $g$ vanish for $\lVert x \rVert > R$. Let $K, L, N \ge 0$ satisfy $|f| \le K$, $\lVert \operatorname{grad} f \rVert \le L$, $|g| \le N$ everywhere.

1. (**Three dimensions**) Let $n = 3$. (i) If $\varphi : \mathbb{R}^3 \to \mathbb{R}$ is continuous, zero for $\lVert y \rVert > R$ and $|\varphi| \le Q$, then $|\mathsf{m}(\varphi(x + r\omega))| \le \frac{R^2}{2r^2}Q$ for all $x$ and all $r \ge R$. (ii) For $ct \ge R$ and all $x$, $|u(x, t)| \le \frac{R^2}{2c^2t^2}K + \frac{R^2}{2ct}L + \frac{R^2}{2c^2t}N$.
2. (**Two dimensions**) Let $n = 2$. (i) For all $t > 0$ and all $x$, $|u(x, t)| \le 2\sqrt2\,(\frac{R}{ct})^{3/2}(K + ctL + tN)$; hence there is $C$ depending only on $R, c, K, L, N$ with $|u(x, t)| \le Ct^{-1/2}$ for $ct \ge R$. (ii) (Faster at a fixed place) If $\lVert x \rVert \le \rho$ and $ct \ge 2(\rho + R)$, then $|u(x, t)| \le \frac{R^2}{\sqrt3\,c^2t^2}(K + ctL + tN)$.
3. (**One dimension**) If $n = 1$, then $u(x, t) = \frac{1}{2c}\int g$ whenever $ct \ge |x| + R$; if $\int g \ne 0$ this value does not become small as time passes.
4. (**The rates cannot be improved**) Let $R = 1$, $f = 0$, $g(x) = (1 - \lVert x \rVert^2)_+^3$. (i) If $n = 3$ and $ct > 1$, then $u(x, t) = \frac{1}{16c^2t}$ for $\lVert x \rVert = ct$, and $0 \le u(x, t) \le \frac{1}{16c(ct - 1)}$ for all $x$; hence the supremum over $x$ of $t|u(x, t)|$ converges to $\frac{1}{16c^2}$ as $t \to \infty$. (ii) If $n = 2$ and $ct \ge 1$, then $u(x, t) \ge \frac{27}{2048\,c\sqrt{ct}}$ for $\lVert x \rVert = ct$.
:::

## 직관

세 차원에서 시각 $t$의 값은 반지름이 $ct$인 구면 위의 평균입니다. 자료는 반지름이 $R$인 공 안에만 있으므로, 구면이 커질수록 공에 걸리는 부분의 비율이 작아집니다. 구면의 넓이는 $4\pi c^2t^2$이고 걸리는 부분은 많아야 $R$만 한 모자이므로 비율은 $\frac{R^2}{c^2t^2}$ 정도입니다. 공식에는 $t$나 $ct$가 한 번 곱해지므로 해의 크기는 $\frac1t$ 정도가 됩니다.

에너지로 거칠게 셈해도 같은 답이 나옵니다. 세 차원의 파동은 두께가 일정한 껍질 안에 있고 껍질의 부피는 $t^2$에 비례합니다. 에너지는 변하지 않으므로 제곱의 크기는 $t^{-2}$, 값의 크기는 $t^{-1}$ 정도여야 합니다. 두 차원에서는 고리의 넓이가 $t$에 비례하므로 $t^{-1/2}$입니다. 한 차원에서는 펼쳐질 곳이 없어 줄어들지 않습니다.

두 차원에서는 자리를 정해 놓고 기다리면 더 빨리 작아집니다. 가장 큰 값은 밖으로 나가는 물결의 앞부분에 있고, 그 자리에 남는 것은 꼬리뿐이기 때문입니다.

## 증명

:::idea
공 $B(0, R)$에 걸리는 구면의 부분은 $x$에서 원점을 보는 방향을 중심으로 하는 모자 안에 있다. 모자의 비율을 띠 함수의 평균으로 잰다. 평면에서는 같은 일을 원마다 하고 반지름에 대하여 적분한다.
:::

:::hint
$\lVert x + r\omega \rVert < R$이면 $\omega$와 $-x/\lVert x \rVert$의 내적이 $\sqrt{1 - R^2/r^2}$보다 크다. 산술평균과 기하평균을 견준다.
:::

:::hint
$\sqrt{c^2t^2 - \rho^2} \ge \sqrt{ct}\,\sqrt{ct - \rho}$이다.
:::

:::proof
$f$, $g$, $\varphi$는 연속이므로 $\lVert y \rVert \ge R$에서도 $0$이고, $f$의 기울기도 $\lVert y \rVert > R$에서 $0$이며 연속이므로 그렇다.

**1의 증명.** (i) $d = \lVert x \rVert$라 하자. $d = 0$이면 $\lVert r\omega \rVert = r \ge R$이므로 평균은 $0$이다. $d > 0$이라 하고 $e = -x/d$, $a = \sqrt{1 - R^2/r^2}$로 두자. $\varphi(x + r\omega) \ne 0$이면 $\lVert x + r\omega \rVert < R$이므로 $d^2 + r^2 - 2dr\langle \omega, e \rangle < R^2$이고
$$
\begin{aligned}
\langle \omega, e \rangle &> \frac{d^2 + (r^2 - R^2)}{2dr} \\
&\ge \frac{2d\sqrt{r^2 - R^2}}{2dr} = a
\end{aligned}
$$
이다. $0 < \delta < 1$에 대하여 $\theta_\delta : [-1, 1] \to \mathbb{R}$를 $[-1, a - \delta]$에서 $0$, $[a, 1]$에서 $1$이고 그 사이에서 일차식인 연속함수라 하자($a \ge 0$이므로 $a - \delta > -1$이다). 모든 $\omega$에서 $|\varphi(x + r\omega)| \le Q\,\theta_\delta(\langle \omega, e \rangle)$이므로 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (1)의 (ii)와 (7)($c_3 = \frac12$)에 의해
$$
\begin{aligned}
&\bigl|\mathsf{m}(\varphi(x + r\omega))\bigr| \\
&\ \le \frac Q2\int_{-1}^{1} \theta_\delta(s)\,ds \\
&\ = \frac Q2\Bigl(1 - a + \frac\delta2\Bigr)
\end{aligned}
$$
이다. $\delta$는 얼마든지 작아도 되므로 왼쪽은 $\frac Q2(1 - a)$ 이하이다. $0 \le q \le 1$이면 $\sqrt{1 - q} \ge 1 - q$이므로 $1 - a \le R^2/r^2$이다.

(ii) [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 (4)와 (2)에 의해 $u(x, t)$는 $f(y) + ct\langle \operatorname{grad} f(y), \omega \rangle + t\,g(y)$($y = x + ct\omega$)의 평균이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 이 함수의 절댓값은 $|f| + ct\lVert \operatorname{grad} f \rVert + t|g|$의 $y$에서의 값 이하이다. 이 함수는 연속이고 $\lVert y \rVert > R$에서 $0$이며 $Q = K + ctL + tN$으로 눌리므로 $r = ct$로 (i)을 쓴다.

**2의 증명.** $\Phi = |f| + ct\lVert \operatorname{grad} f \rVert + t|g|$, $Q = K + ctL + tN$이라 하자. [[wave-equation-in-the-plane|평면의 파동방정식의 푸아송 공식]]의 (3)에서 $\lVert z \rVert < 1$이므로 $|w_{x,t}(z)| \le \Phi(x + ctz)$이고, 같은 공식의 (2)를 $\Phi$에 쓰면
$$
\begin{aligned}
&|u(x, t)| \\
&\ \le \frac{1}{2\pi ct}\int_{B(x,ct)} \tfrac{\Phi(y)\,dy}{\sqrt{c^2t^2 - \lVert y - x \rVert^2}}
\end{aligned} \quad (\dagger)
$$
이다.

(i) $\mu(\rho) = \mathsf{m}(\Phi(x + \rho\omega))$라 하자. $2\kappa_2 = 2\pi$이므로 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)에 의해 $(\dagger)$의 오른쪽은
$$
\frac{1}{ct}\int_0^{ct} \frac{\rho\,\mu(\rho)}{\sqrt{c^2t^2 - \rho^2}}\,d\rho
$$
이다. $\rho\,\mu(\rho) \le RQ$임을 보인다. $\rho \le R$이면 $\mu(\rho) \le Q$이므로 그렇다. $\rho > R$이라 하자. (1)의 (i)에서 한 계산은 차원과 무관하게 $\Phi(x + \rho\omega) \ne 0$이면 $\langle \omega, e \rangle > a = \sqrt{1 - R^2/\rho^2}$임을 준다($x = 0$이면 $\mu(\rho) = 0$이다). $\theta_\delta$로 누르고 평균의 (7)($c_2 = \frac1\pi$)을 쓴 뒤 $\delta$를 $0$으로 보내면
$$
\mu(\rho) \le \frac Q\pi\int_a^1 \frac{ds}{\sqrt{1 - s^2}}
$$
이고, $s = \cos\alpha$로 [[change-of-variables|치환]]하면 적분은 $\cos\alpha_0 = a$, $0 < \alpha_0 < \frac\pi2$인 $\alpha_0$이다. $\sin\alpha_0 = R/\rho$이고 $0 \le \alpha \le \frac\pi2$에서 $\sin\alpha \ge \frac2\pi\alpha$이므로 $\alpha_0 \le \frac{\pi R}{2\rho}$이다. 곧 $\rho\,\mu(\rho) \le \frac12RQ$이다.

$\bigl|\rho - \lVert x \rVert\bigr| \ge R$이면 $\lVert x + \rho\omega \rVert \ge R$이므로 $\mu(\rho) = 0$이다. 따라서 $\mu(\rho) \ne 0$인 $\rho$는 길이가 $2R$ 이하인 구간 $(\rho_0, \rho_1) \subseteq (0, ct)$에 든다. $\sqrt{c^2t^2 - \rho^2} \ge \sqrt{ct}\,\sqrt{ct - \rho}$이므로
$$
\begin{aligned}
&|u(x, t)| \\
&\ \le \frac{RQ}{(ct)^{3/2}}\int_{\rho_0}^{\rho_1} \frac{d\rho}{\sqrt{ct - \rho}} \\
&\ \le \frac{RQ}{(ct)^{3/2}} \cdot 2\sqrt{2R}
\end{aligned}
$$
이다. 마지막 적분은 $2\sqrt{ct - \rho_0} - 2\sqrt{ct - \rho_1}$이고, $\sqrt{p + q} \le \sqrt p + \sqrt q$에 의해 $2\sqrt{\rho_1 - \rho_0}$ 이하이다. 이런 구간이 없으면 $u(x, t) = 0$이다. $ct \ge R$이면 $(ct)^{-3/2} \le R^{-1}(ct)^{-1/2}$이므로 적은 $C$가 있다.

(ii) $\Phi(y) \ne 0$이면 $\lVert y - x \rVert < \rho + R \le \frac{ct}{2}$이므로 $\sqrt{c^2t^2 - \lVert y - x \rVert^2} \ge \frac{\sqrt3}{2}ct$이다. $(\dagger)$의 오른쪽은 $\frac{1}{2\pi ct} \cdot \frac{2}{\sqrt3\,ct} \cdot \pi R^2Q$ 이하이다.

**3의 증명.** [[dalembert-formula|달랑베르 공식]]의 (2)에 의해 $u$는 $\mathbb{R}^2$에서 파동방정식의 해인 함수 하나의 제한이고, 그 함수의 초깃값도 $f$, $g$이다. 여기에 [[huygens-principle|하위헌스 원리]]의 (3)을 쓴다.

**4의 증명.** (i) 초깃값이 같은 해는 하나뿐이므로([[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)) [[radial-waves|3차원의 구면파]]의 (4)의 식을 쓸 수 있다. $r = \lVert x \rVert$라 하자. $ct > 1$이면 $r + ct > 1$이므로 둘째 항은 $0$이고, $r > 0$에서
$$
u(x, t) = \frac{\bigl(1 - (r - ct)^2\bigr)_+^4}{16cr}
$$
이며 $u(0, t) = 0$이다. $r = ct$이면 값은 $\frac{1}{16c^2t}$이다. $u(x, t) \ne 0$이면 $r > ct - 1$이므로 위쪽 어림이 나온다. 상한은 $\frac{1}{16c^2}$ 이상이고 $\frac{t}{16c(ct - 1)}$ 이하이다.

(ii) $\lVert x \rVert = ct \ge 1$이고 $e = x/(ct)$, $G = B\bigl(\frac14e, \frac14\bigr)$라 하자. $y \in G$이면 $\lVert y \rVert < \frac12$이므로 $g(y) \ge \bigl(\frac34\bigr)^3 = \frac{27}{64}$이다. 또 $\lVert x - \frac14e \rVert = ct - \frac14$이므로 $\lVert y - x \rVert < ct$이고, $\lVert y - x \rVert \ge ct - \frac12$이므로
$$
\begin{aligned}
&c^2t^2 - \lVert y - x \rVert^2 \\
&\ = (ct - \lVert y - x \rVert)(ct + \lVert y - x \rVert) \\
&\ \le \tfrac12 \cdot 2ct = ct
\end{aligned}
$$
이다. 푸아송 공식의 (3)과 (2)에서 $g \ge 0$이므로 적분하는 곳을 $G$로 줄이면
$$
u(x, t) \ge \frac{1}{2\pi c} \cdot \frac{27}{64\sqrt{ct}} \cdot \frac{\pi}{16}
$$
이고 오른쪽은 $\frac{27}{2048\,c\sqrt{ct}}$이다.
:::

## 예시와 반례

:::example[세 차원에서 어림과 참값]
$c = 1$, $R = 1$이고 (4)의 $g$를 씁니다. $N = 1$이므로 (1)은 $t\,|u| \le \frac12$를 줍니다. 참값의 상한은 $t = 2$, $5$, $20$에서 $t$를 곱해 약 $0.0635$, $0.0627$, $0.0625$이고 $\frac{1}{16} = 0.0625$로 갑니다. 어림의 상수는 여덟 배쯤 크지만 $t$에 대한 차수는 맞습니다.
:::

:::example[두 차원에서 가장 큰 값과 한곳의 값]
$c = 1$이고 (4)의 $g$를 평면에서 씁니다. $\sqrt t$에 가장 큰 값을 곱한 수를 수치로 구하면 $t = 5$, $20$, $80$에서 약 $0.159$, $0.157$, $0.157$입니다. 원점의 값은 훨씬 작아서 $t\,u(0, t)$가 같은 시각에 약 $0.1255$, $0.1250$, $0.1250$입니다.
:::

:::counterexample[공 안에서 출발하지 않은 파동]
초깃값이 공 밖에서 $0$이라는 가정을 빼면 (1)은 거짓입니다. 평면파 $u(x, t) = \cos(x_1 - ct)$는 모든 시각에 가장 큰 값이 $1$입니다. 공간 전체에 이미 퍼져 있는 파동은 더 퍼질 수 없습니다.
:::

:::counterexample[두 차원에서 세 차원의 빠르기를 바라면]
$n = 2$에서 모든 $x$에 대하여 $|u(x, t)| \le \frac Ct$인 $C$는 일반으로 없습니다. (4)의 (ii)의 해에서 $t\,u(x, t)$는 $\lVert x \rVert = ct$일 때 $\frac{27\sqrt t}{2048\,c^{3/2}}$ 이상이므로 한없이 커집니다.
:::

## 확인 질문

:::check[$n = 3$이고 $g = 0$이면 $|u|$는 $t^{-2}$의 빠르기로 작아집니까?]
(1)의 (ii)에서 $K$의 항은 $t^{-2}$이지만 $L$의 항은 $t^{-1}$입니다. $f$가 영함수가 아니면 $L > 0$이므로 이 어림이 주는 것은 $t^{-1}$입니다. 처음 모양의 경사가 만드는 몫이 남기 때문입니다.
:::

:::check[에너지 $\mathfrak{E}_u$는 변하지 않는데 어떻게 $u$가 작아질 수 있습니까?]
에너지는 온 공간에 걸친 적분입니다. 값이 작아지는 만큼 파동이 있는 곳의 부피가 커지면 적분은 그대로일 수 있습니다. 한 차원에서는 파동이 나누어 갈 곳이 늘지 않아 값도 줄지 않습니다.
:::
