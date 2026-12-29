---
title: 끝값이 0인 함수의 비르팅거 부등식
title_en: Wirtinger's Inequality for Functions Vanishing at the Endpoints
aliases: [디리클레 조건의 비르팅거 부등식, 끝점에서 0인 함수의 비르팅거 부등식, 한 변수 푸앵카레 부등식, Dirichlet-Wirtinger inequality, one-dimensional Poincaré inequality]
kind: theorem
field: calculus-of-variations
msc: ["26D10", "49J05"]
level: undergrad
summary: 구간의 양 끝에서 0 인 함수는 도함수의 제곱의 적분이 함수의 제곱의 적분의 (π/구간의 길이)² 배 이상이다. 등호는 사인의 반 물결 하나에서만 성립하고, 상수를 더 키우면 부등식이 깨진다.
requires: [piecewise-c1-function, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, inverse-cosine, derivative-rules, chain-rule, wirtinger-inequality]
proof: full
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§3 Conjugate points, Lemma 3.5 (p.10)와 그 앞의 문장 (p.9)"
    checked: original
    note: "출처는 끝점에서 0 인 연속미분가능한 함수에 대해 상수가 (b − a)²/2 인 부등식을 적고, 프리드리히스 부등식의 특수한 경우이며 슈바르츠 부등식으로도 보일 수 있다고만 말한다. 이 항목의 상수는 (b − a)²/π² 이라 더 작다. 가장 좋은 상수와 등호 조건, 증명은 이 항목에서 더한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1_0[a, b]$, 조각마다 연속인 함수의 적분은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이며 $\pi$는 [[definition-of-pi|원주율]]이다. $a < b$이고
$$
\begin{gathered}
\omega = \frac{\pi}{b - a}, \\
\sigma(x) = \sin(\omega(x - a))
\end{gathered}
$$
로 둔다. $\sigma \in \mathsf{PC}^1_0[a, b]$이다. $\eta \in \mathsf{PC}^1_0[a, b]$라 하자.

1. (부등식)
   $$
   \int_a^b (\eta')^2 \ge \omega^2 \int_a^b \eta^2
   $$
   이다.
2. (등호) (1)이 등호인 것은 정확히 실수 $C$가 있어 $\eta = C\sigma$일 때이다.
3. (다른 상수) $k$가 실수이면
   $$
   \begin{aligned}
   &\int_a^b \bigl((\eta')^2 - k^2\eta^2\bigr) \\
   &\quad \ge \Bigl(1 - \frac{k^2}{\omega^2}\Bigr)\int_a^b (\eta')^2
   \end{aligned}
   $$
   이다. $|k|(b - a) \le \pi$이면 왼쪽은 $0$ 이상이고, $|k|(b - a) < \pi$이면 왼쪽이 $0$인 것은 정확히 $\eta$가 상수함수 $0$일 때이다.
4. (상수를 키울 수 없다) $C$와 $k$가 실수이면
   $$
   \begin{aligned}
   &\int_a^b \bigl((C\sigma')^2 - k^2(C\sigma)^2\bigr) \\
   &\quad = \frac{b - a}{2}\,C^2(\omega^2 - k^2)
   \end{aligned}
   $$
   이다. 따라서 $|k|(b - a) > \pi$이면 $\int_a^b \bigl((\eta')^2 - k^2\eta^2\bigr)$은 $\mathsf{PC}^1_0[a, b]$에서 아래로 유계가 아니다.
:::

:::english
Let $a<b$, $\omega=\pi/(b-a)$ and $\sigma(x)=\sin(\omega(x-a))$, so $\sigma\in\mathsf{PC}^1_0[a,b]$. Let $\eta\in\mathsf{PC}^1_0[a,b]$. (1) $\int_a^b(\eta')^2\ge\omega^2\int_a^b\eta^2$. (2) Equality holds in (1) if and only if $\eta=C\sigma$ for some real $C$. (3) For every real $k$, $\int_a^b((\eta')^2-k^2\eta^2)\ge(1-k^2/\omega^2)\int_a^b(\eta')^2$. The left side is nonnegative if $|k|(b-a)\le\pi$; if $|k|(b-a)<\pi$, it is zero only for $\eta=0$. (4) For real $C$ and $k$, $\int_a^b((C\sigma')^2-k^2(C\sigma)^2)=\frac{b-a}{2}C^2(\omega^2-k^2)$. Hence, if $|k|(b-a)>\pi$, the functional $\int_a^b((\eta')^2-k^2\eta^2)$ is not bounded below on $\mathsf{PC}^1_0[a,b]$.
:::

## 직관

양 끝을 못에 묶은 고무줄을 들어 올린다고 생각해 봅시다. 높이 올리려면 끝에서부터 기울기가 생겨야 합니다. 그래서 $\eta$가 크면 $\eta'$도 어느 정도 커야 합니다. 구간이 길면 천천히 올라갈 수 있으므로 필요한 기울기가 작아집니다. 상수 $\omega^2 = \pi^2/(b - a)^2$이 길이의 제곱에 반비례하는 것이 이 때문입니다.

가장 효율이 좋은 모양은 사인의 반 물결입니다. 증명은 $\eta$를 이 모양과 견줍니다. $\eta$가 $\sigma$의 상수배이면 $\eta'/\eta = \sigma'/\sigma$이므로, 차 $\eta' - (\sigma'/\sigma)\eta$는 $\eta$가 $\sigma$의 상수배에서 얼마나 벗어났는지를 잽니다. 이 차를 제곱해 적분하면 $\int((\eta')^2 - \omega^2\eta^2)$이 됩니다. 제곱의 적분은 음수가 아닙니다.

이름이 같은 [[wirtinger-inequality|비르팅거 부등식]]은 다른 진술입니다. 그쪽은 주기함수를 다루고, 끝값 대신 한 주기의 적분이 $0$이라고 가정합니다. 여기서는 함수가 주기적일 필요도, 적분이 $0$일 필요도 없고 양 끝의 값이 $0$이면 됩니다.

## 증명

:::idea
$(a, b)$에서 $\sigma > 0$이므로 $r = \sigma'/\sigma$를 쓸 수 있다. $(\eta')^2 - \omega^2\eta^2$은 $(\eta' - r\eta)^2$과 $r\eta^2$의 도함수의 합이다. $r$은 끝점에서 값이 없지만 $r\eta^2$은 끝점으로 가면 $0$에 가까워진다.
:::

:::hint
$r' = -\omega^2 - r^2$임을 확인하고 $(r\eta^2)'$을 전개해 보라.
:::

:::hint
$x$가 $a$에 가까우면 $|\eta(x)|$는 $x - a$의 상수배 이하이다. $\sigma(x)$는 $x - a$의 상수배 이상인가?
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[chain-rule|연쇄법칙]]에 의해 $\sigma$는 연속미분가능하고 $\sigma'(x) = \omega\cos(\omega(x - a))$이며 $\sigma'' = -\omega^2\sigma$이다. $\sin 0 = \sin\pi = 0$이므로 $\sigma \in \mathsf{PC}^1_0[a, b]$이다. $a < x < b$이면 $0 < \omega(x - a) < \pi$이므로 [[inverse-cosine|아크코사인]]의 (1)의 (ii)에 의해 $\sigma(x) > 0$이다.

**항등식.** $a < \alpha < \beta < b$라 하자. $[\alpha, \beta]$에서 $r = \sigma'/\sigma$는 연속미분가능하고
$$
\begin{aligned}
r' &= \frac{\sigma''\sigma - (\sigma')^2}{\sigma^2} \\
&= -\omega^2 - r^2
\end{aligned}
$$
이다([[derivative-rules|몫의 법칙]]). 조각 (8)의 (ii)에 의해 $r\eta^2 \in \mathsf{PC}^1[\alpha, \beta]$이고, $\eta$의 꺾인 점이 아닌 모든 점에서
$$
\begin{aligned}
&(\eta' - r\eta)^2 + (r\eta^2)' \\
&\quad = (\eta')^2 - 2r\eta\eta' + r^2\eta^2 \\
&\qquad + 2r\eta\eta' + r'\eta^2 \\
&\quad = (\eta')^2 - \omega^2\eta^2
\end{aligned}
$$
이다. 조각 (6)으로 적분하면
$$
\begin{aligned}
&\int_\alpha^\beta \bigl((\eta')^2 - \omega^2\eta^2\bigr) \\
&\quad = \int_\alpha^\beta (\eta' - r\eta)^2 \\
&\qquad + r(\beta)\eta(\beta)^2 - r(\alpha)\eta(\alpha)^2
\end{aligned}
$$
이다. 이것을 (가)라 부른다.

**끝점의 항.** 조각 (5)의 (iv)의 $M$을 잡으면 $\eta(a) = \eta(b) = 0$이므로 $|\eta(x)| \le M(x - a)$이고 $|\eta(x)| \le M(b - x)$이다. $0 < \omega(x - a) \le 2$이면 코사인과 사인의 도함수의 (4)의 (iv)에 의해 $\sigma(x) \ge \omega(x - a)/3$이고, $|\sigma'(x)| \le \omega$이므로
$$
\begin{aligned}
|r(x)\eta(x)^2| &\le \frac{3}{x - a}\,M^2(x - a)^2 \\
&= 3M^2(x - a)
\end{aligned}
$$
이다. 아크코사인의 (1)의 (iii)에 의해 $\sigma(x) = \sin(\pi - \omega(x - a)) = \sin(\omega(b - x))$이므로, $0 < \omega(b - x) \le 2$이면 같은 방법으로 $|r(x)\eta(x)^2| \le 3M^2(b - x)$이다. 따라서 $x$가 $a$나 $b$로 갈 때 $r(x)\eta(x)^2$은 $0$으로 간다.

**(1).** $a < \alpha < \beta < b$를 고정한다. $a < \alpha' < \alpha$, $\beta < \beta' < b$인 $\alpha'$, $\beta'$에 (가)를 쓰고, 제곱의 적분을 $[\alpha, \beta]$로 줄이면
$$
\begin{aligned}
&\int_{\alpha'}^{\beta'} \bigl((\eta')^2 - \omega^2\eta^2\bigr) \\
&\quad \ge \int_\alpha^\beta (\eta' - r\eta)^2 \\
&\qquad + r(\beta')\eta(\beta')^2 - r(\alpha')\eta(\alpha')^2
\end{aligned}
$$
이다. $\alpha'$이 $a$로, $\beta'$이 $b$로 갈 때, 조각마다 연속인 함수는 유계이므로 왼쪽은 $\int_a^b \bigl((\eta')^2 - \omega^2\eta^2\bigr)$로 간다. 그러므로
$$
\begin{aligned}
&\int_a^b \bigl((\eta')^2 - \omega^2\eta^2\bigr) \\
&\quad \ge \int_\alpha^\beta (\eta' - r\eta)^2 \ge 0
\end{aligned}
$$
이다. 이것을 (나)라 부른다. (1)이 증명되었다.

**(4)와 (2).** $\sigma\sigma'$의 도함수는 $(\sigma')^2 - \omega^2\sigma^2$이고 $\sigma\sigma'$은 $a$와 $b$에서 $0$이므로 $\int_a^b (\sigma')^2 = \omega^2\int_a^b \sigma^2$이다. 또 [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $(\sigma')^2 + \omega^2\sigma^2 = \omega^2$이므로 두 적분의 합은 $\omega^2(b - a)$이다. 따라서
$$
\begin{gathered}
\int_a^b (\sigma')^2 = \frac{b - a}{2}\,\omega^2, \\
\int_a^b \sigma^2 = \frac{b - a}{2}
\end{gathered}
$$
이고 (4)의 등식이 나온다. $|k| > \omega$이면 $C$를 크게 잡아 값을 얼마든지 작게 할 수 있다.

$\eta = C\sigma$이면 (4)에 $k = \omega$를 넣어 (1)이 등호이다. 거꾸로 (1)이 등호라 하자. (나)에 의해 $a < \alpha < \beta < b$인 모든 $\alpha$, $\beta$에서 $\int_\alpha^\beta (\eta' - r\eta)^2 = 0$이므로, 조각 (4)에 의해 $[\alpha, \beta]$에서 유한 개의 점을 빼고 $\eta' = r\eta$이다. 그 점들에서
$$
\Bigl(\frac{\eta}{\sigma}\Bigr)' = \frac{\eta'\sigma - \eta\sigma'}{\sigma^2} = \frac{\eta' - r\eta}{\sigma} = 0
$$
이므로 조각 (6)에 의해 $\eta/\sigma$는 $[\alpha, \beta]$에서 상수함수이다. $(a, b)$의 두 점은 언제나 그런 $[\alpha, \beta]$ 하나에 함께 들므로 $\eta/\sigma$는 $(a, b)$에서 상수 $C$이다. 끝점에서는 $\eta$와 $\sigma$가 모두 $0$이므로 $[a, b]$에서 $\eta = C\sigma$이다.

**(3).** (1)에 $k^2/\omega^2 \ge 0$을 곱하면 $k^2\int_a^b \eta^2 \le (k^2/\omega^2)\int_a^b (\eta')^2$이고, 이것을 $\int_a^b (\eta')^2$에서 뺀다. $|k| \le \omega$이면 오른쪽은 $0$ 이상이다. $|k| < \omega$이고 왼쪽이 $0$이면 $\int_a^b (\eta')^2 = 0$이므로 조각 (4)와 (6)에 의해 $\eta$는 상수함수이고, $\eta(a) = 0$이므로 $\eta = 0$이다. $\eta = 0$이면 왼쪽은 $0$이다.
:::

## 예시와 반례

:::example[포물선으로 얻는 $\pi$의 어림]
$[0, 1]$에서 $\eta(x) = x(1 - x)$라 합시다. $\int_0^1 (\eta')^2 = \int_0^1 (1 - 2x)^2\,dx = \tfrac{1}{3}$이고 $\int_0^1 \eta^2 = \tfrac{1}{3} - \tfrac{1}{2} + \tfrac{1}{5} = \tfrac{1}{30}$입니다. (1)은 $\tfrac{1}{3} \ge \tfrac{\pi^2}{30}$, 곧 $\pi^2 \le 10$이라고 말합니다. $\pi^2$은 약 $9.87$이므로 포물선은 사인의 반 물결에 아주 가까운 모양입니다.
:::

:::counterexample[한쪽 끝만 $0$인 함수]
$[0, 1]$에서 $\eta(x) = \sin(\pi x/2)$이면 $\eta(0) = 0$이지만 $\eta(1) = 1$입니다. $\int_0^1 (\eta')^2 = \pi^2/8$이고 $\int_0^1 \eta^2 = 1/2$이므로 $\int_0^1 (\eta')^2 = \tfrac{\pi^2}{4}\int_0^1 \eta^2 < \pi^2 \int_0^1 \eta^2$입니다. 이 함수에서는 (1)의 부등식이 깨집니다. 상수함수 $1$에서는 왼쪽이 아예 $0$입니다.
:::

## 확인 질문

:::check[구간의 길이가 두 배가 되면 (1)의 상수는 몇 배가 되는가?]
$\omega = \pi/(b - a)$가 절반이 되므로 $\omega^2$은 $\tfrac{1}{4}$배가 됩니다. 긴 구간에서는 같은 높이까지 더 완만하게 오를 수 있습니다.
:::

:::check[$[0, 1]$에서 가운데의 높이가 $1$인 삿갓 모양 함수는 (1)을 얼마나 여유 있게 만족하는가?]
기울기가 $2$와 $-2$이므로 $\int_0^1 (\eta')^2 = 4$이고, $\int_0^1 \eta^2 = 2\int_0^{1/2} 4x^2\,dx = \tfrac{1}{3}$입니다. 비는 $12$이고 $\pi^2$보다 큽니다. 꺾인 점이 있는 함수도 $\mathsf{PC}^1_0[0, 1]$에 들므로 (1)의 대상입니다.
:::
