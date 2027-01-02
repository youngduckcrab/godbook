---
title: 엔트로피 해의 최대 원리와 변동
title_en: Maximum Principle and Variation Bounds for Entropy Solutions
aliases: [엔트로피 해의 최대 원리, 전변동 감소, maximum principle for conservation laws, total variation diminishing]
kind: theorem
field: partial-differential-equations
msc: ["35L65", "35B50", "35B45"]
level: grad
summary: 엔트로피 해의 값이 초깃값의 범위를 벗어나지 않고, 단조와 주기가 시각이 지나도 남으며, 전변동이 초깃값의 전변동을 넘지 않음을 증명한다. 해가 시각에 대하여 적분의 뜻으로 립시츠라는 것도 얻는다. 모두 해를 상수나 평행이동한 해와 견준 결과다.
requires: [entropy-solution, l1-contraction-for-entropy-solutions, integrable-functions-continuous-in-time, weak-solution-of-a-conservation-law, total-variation-on-the-line, mollification-of-integrable-functions, smooth-bump-functions, nonuniqueness-of-weak-solutions]
proof: full
sources:
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Proposition 19.3 (인쇄 p.127), Lemma 21.5 (인쇄 p.144)"
    checked: original
    note: "Proposition 19.3 은 증명 없이, 엔트로피 해의 절댓값의 상한이 초깃값의 것 이하이고 초깃값이 유계변동이면 시각마다의 변동이 초깃값의 변동 이하라고 적는다. (1)의 (i)과 (3)의 (iii)이 이것에 해당한다. Lemma 21.5 는 유한부피법으로 만든 근사해의 이웃한 값의 차의 합이 시각마다 늘지 않는다는 것이다. (1)–(5)의 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Asymptotic Behaviour 소절, shock_waves.tex:1481–1488"
    checked: original
    note: "출처는 주기가 있는 해의 한 주기의 적분이 시각에 따라 변하지 않는다고 적는다. (5)의 (i)의 둘째 식이 이것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$T$는 양의 실수이거나 $\infty$이고 $E_T$, 단면, 거의 같다는 말과 거의 $g \le h$라는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다. $F$는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 뜻으로 국소 립시츠이고, $u$는 초깃값이 $f$인 $E_T$ 위의 $F$의 엔트로피 해이다. $u$의 값은 모두 닫힌구간 $[\alpha, \beta]$에 들고, $\Lambda$는 $[\alpha, \beta]$에서의 $F$의 립시츠 상수이다. 전변동 $\operatorname{TV}$는 [[total-variation-on-the-line|함수의 전변동]]의 것이다. $m \le M$, $a \le b$는 실수이고 $0 \le t < T$이다. 다음이 성립한다.

1. (**최대 원리**)
   - (i) 거의 $m \le f \le M$이면 거의 $m \le u \le M$이다.
   - (ii) (구간에서의 꼴) $0 \le t_0 \le t_1 < T$이고 $\tau = t_1 - t_0$이라 하자. $\int_{a - \Lambda\tau}^{b + \Lambda\tau} (u(x, t_0) - M)^+\,dx = 0$이면 $\int_a^b (u(x, t_1) - M)^+\,dx = 0$이다. $\int_{a - \Lambda\tau}^{b + \Lambda\tau} (m - u(x, t_0))^+\,dx = 0$이면 $\int_a^b (m - u(x, t_1))^+\,dx = 0$이다.
   - (iii) 거의 $m \le f \le M$이면 $\overline{u} = \min(\max(u, m), M)$은 $u$와 거의 같은 엔트로피 해이고 값이 모두 $[m, M]$에 든다. 따라서 이 정리의 나머지에서 $\Lambda$를 $[m, M]$에서의 $F$의 립시츠 상수로 바꾸어도 된다.
2. (단조의 보존) $f$가 단조증가이면, 모든 $h > 0$에서 거의 $u(x, t) \le u(x + h, t)$이고 $u(\cdot, t)$는 단조증가함수와 거의 같다. 단조증가를 단조감소로, $\le$를 $\ge$로 바꾸어도 성립한다.
3. (**변동의 어림**) $h$는 실수이다.
   - (i) $\int_a^b |u(x + h, t) - u(x, t)|\,dx \le \int_{a - \Lambda t}^{b + \Lambda t} |f(x + h) - f(x)|\,dx$이다.
   - (ii) $\operatorname{TV}(f) < \infty$이면 $\int_{\mathbb{R}} |u(x + h, t) - u(x, t)|\,dx \le |h|\operatorname{TV}(f)$이다.
   - (iii) $\operatorname{TV}(f) < \infty$이면 $u(\cdot, t)$와 거의 같고 $\operatorname{TV}(g) \le \operatorname{TV}(f)$인 함수 $g : \mathbb{R} \to \mathbb{R}$가 있다.
4. (**시각에 대한 립시츠 어림**) $\operatorname{TV}(f) < \infty$이고 $0 \le s \le t$이면
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u(x, t) - u(x, s)|\,dx \\
   &\quad \le \Lambda\operatorname{TV}(f)\,(t - s)
   \end{aligned}
   $$
   이다.
5. (주기) $\ell > 0$이고 모든 실수 $x$에서 $f(x + \ell) = f(x)$라 하자.
   - (i) $u(x + \ell, t)$는 $u(x, t)$와 거의 같고, $\int_0^\ell u(x, t)\,dx = \int_0^\ell f$이다.
   - (ii) $v$도 $F$의 엔트로피 해이고 초깃값 $g$가 모든 $x$에서 $g(x + \ell) = g(x)$를 만족하면 $\int_0^\ell |u - v|(x, t)\,dx \le \int_0^\ell |f - g|$이다.
:::

:::english
$T$ is a positive real number or $\infty$; $E_T$, sections, and the phrases "almost equal" and "almost $g \le h$" are those of the item on bounded functions continuous in time. $F$ is locally Lipschitz in the sense of the item on entropy pairs and entropy solutions, and $u$ is an entropy solution for $F$ on $E_T$ with initial value $f$. All values of $u$ lie in a closed interval $[\alpha, \beta]$, and $\Lambda$ is a Lipschitz constant of $F$ on $[\alpha, \beta]$. The total variation $\operatorname{TV}$ is that of the item on the total variation of a function. $m \le M$ and $a \le b$ are real numbers and $0 \le t < T$. The following hold.

1. (**Maximum principle**)
   - (i) If almost $m \le f \le M$, then almost $m \le u \le M$.
   - (ii) (Form on intervals) Let $0 \le t_0 \le t_1 < T$ and $\tau = t_1 - t_0$. If $\int_{a - \Lambda\tau}^{b + \Lambda\tau} (u(x, t_0) - M)^+\,dx = 0$, then $\int_a^b (u(x, t_1) - M)^+\,dx = 0$. If $\int_{a - \Lambda\tau}^{b + \Lambda\tau} (m - u(x, t_0))^+\,dx = 0$, then $\int_a^b (m - u(x, t_1))^+\,dx = 0$.
   - (iii) If almost $m \le f \le M$, then $\overline{u} = \min(\max(u, m), M)$ is an entropy solution almost equal to $u$, and all its values lie in $[m, M]$. Hence in the rest of this theorem $\Lambda$ may be replaced by a Lipschitz constant of $F$ on $[m, M]$.
2. (Preservation of monotonicity) If $f$ is increasing, then almost $u(x, t) \le u(x + h, t)$ for every $h > 0$, and $u(\cdot, t)$ is almost equal to an increasing function. The same holds with increasing replaced by decreasing and $\le$ by $\ge$.
3. (**Variation bounds**) Let $h$ be real.
   - (i) $\int_a^b |u(x + h, t) - u(x, t)|\,dx \le \int_{a - \Lambda t}^{b + \Lambda t} |f(x + h) - f(x)|\,dx$.
   - (ii) If $\operatorname{TV}(f) < \infty$, then $\int_{\mathbb{R}} |u(x + h, t) - u(x, t)|\,dx \le |h|\operatorname{TV}(f)$.
   - (iii) If $\operatorname{TV}(f) < \infty$, there is a function $g : \mathbb{R} \to \mathbb{R}$ almost equal to $u(\cdot, t)$ with $\operatorname{TV}(g) \le \operatorname{TV}(f)$.
4. (**Lipschitz estimate in time**) If $\operatorname{TV}(f) < \infty$ and $0 \le s \le t$, then
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u(x, t) - u(x, s)|\,dx \\
   &\quad \le \Lambda\operatorname{TV}(f)\,(t - s).
   \end{aligned}
   $$
5. (Periodicity) Let $\ell > 0$ and $f(x + \ell) = f(x)$ for every real $x$.
   - (i) $u(x + \ell, t)$ is almost equal to $u(x, t)$, and $\int_0^\ell u(x, t)\,dx = \int_0^\ell f$.
   - (ii) If $v$ is also an entropy solution for $F$ and its initial value $g$ satisfies $g(x + \ell) = g(x)$ for every $x$, then $\int_0^\ell |u - v|(x, t)\,dx \le \int_0^\ell |f - g|$.
:::

## 직관

엔트로피 해끼리는 서로 견줄 수 있습니다. 그리고 우리는 견줄 해를 많이 알고 있습니다. 상수는 해이고, 해를 옆으로 민 것도 해입니다. 이 정리의 대부분은 $u$를 그런 해와 견준 것입니다. 상수 $M$과 견주면 값이 $M$을 넘지 않는다는 것이 나오고, $h$만큼 민 해와 견주면 변동의 어림이 나옵니다.

변동이 늘지 않는다는 것은 새로운 물결이 생기지 않는다는 뜻입니다. 봉우리는 낮아지거나 서로 합쳐질 수 있지만, 평평하던 곳에서 저절로 솟아오르지 않습니다. 방정식의 해 가운데 초깃값이 $0$인데도 봉우리가 솟는 것이 있다면 그것은 엔트로피 해가 아닙니다.

시각에 대한 어림 (4)는 위치의 변동을 시각의 변화로 바꾼 것입니다. 신호는 많아야 빠르기 $\Lambda$로 움직이므로 시간 $t - s$ 동안 그래프는 많아야 $\Lambda(t - s)$만큼 밀리고, 민 그래프와의 차이는 민 거리와 전변동의 곱 이하입니다.

## 증명

:::idea
(1), (2), (3), (5)는 $u$를 상수나 $u(x + h, t)$와 견주어 L¹ 축소와 비교를 쓴다. (4)는 시험함수를 곱한 적분을 방정식으로 바꾸고, 시험함수의 도함수를 차분몫으로 바꾸어 차분을 $F(u)$로 옮긴다.
:::

:::hint
(4)에서 $w = u(\cdot, t) - u(\cdot, s)$의 절댓값을 적분하려면 부호를 곱하고 싶다. 부호 대신 $w/(|w| + \delta)$를 매끄럽게 한 함수를 시험함수로 써 보라.
:::

:::proof
"축소 (1)"은 [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 번호이다. [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 (4)와 (6)에 의해 상수함수와 $u(x + h, t)$는 $F$의 엔트로피 해이고, $u(x + h, t)$의 값은 $[\alpha, \beta]$에 들며 초깃값은 $f(x + h)$이다.

**(1).** (ii) $M \ge \beta$이면 결론은 분명하다. $\alpha \le M < \beta$이면 상수 $M$은 값이 $[\alpha, \beta]$에 드는 엔트로피 해이므로 축소 (6)의 둘째 부등식을 $u$와 $M$에 쓴다. $M < \alpha$이면 $u - M \ge \alpha - M > 0$이므로 가정은 $a - \Lambda\tau = b + \Lambda\tau$일 때만 성립할 수 있고, 그때 $a = b$이므로 결론은 분명하다. 아래쪽은 상수 $m$과 $u$의 자리를 바꾸어 같은 방법으로 얻는다. (i)은 $t_0 = 0$으로 두고 모든 $a$, $b$에서 쓴 것이다.

(iii) (i)과 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 (4)에 의해 $\overline{u}$는 $u$와 거의 같다. 그 항목의 (1)에 의해 $\overline{u} \in \mathfrak{B}_T$이므로 엔트로피 짝과 엔트로피 해의 (9)에 의해 엔트로피 해이다. 이 정리의 나머지의 적분은 거의 같은 함수로 바꾸어도 같다. 초깃값을 $\overline{f} = \min(\max(f, m), M)$으로 바꾸면 (2)의 단조와 (5)의 주기는 남고, 자르는 함수의 립시츠 상수가 $1$이므로 [[total-variation-on-the-line|함수의 전변동]]의 (1)의 (iv)에 의해 $\operatorname{TV}(\overline{f}) \le \operatorname{TV}(f)$이며, $|\overline{f}(x + h) - \overline{f}(x)| \le |f(x + h) - f(x)|$이다.

**(2).** $h > 0$이면 $f(x) \le f(x + h)$이므로 축소 (3)에 의해 거의 $u(x, t) \le u(x + h, t)$이다. 전변동의 (8)에 의해 $u(\cdot, t)$는 단조증가함수와 거의 같다. 단조감소이면 부등호를 뒤집고, 전변동의 (8)은 $-u(\cdot, t)$에 쓴다.

**(3).** (i)은 축소 (1)이다. (ii) 전변동의 (3)에 의해 (i)의 오른쪽은 $|h|\operatorname{TV}(f)$ 이하이므로 $a \to -\infty$, $b \to \infty$로 보낸다. (iii)은 (ii)와 전변동의 (7)이다.

**(4).** $s < t$라 하고 $w(x) = u(x, t) - u(x, s)$로 둔다. 먼저 $\varphi \in C_c^1(\mathbb{R})$이고 $|\varphi| \le 1$이면
$$
\Bigl|\int_{\mathbb{R}} w\varphi\Bigr| \le \Lambda\operatorname{TV}(f)(t - s)
$$
임을 보인다. 엔트로피 해는 약한 해이므로 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]의 (3)에 의해 왼쪽은 $\int_s^t\int_{\mathbb{R}} F(u(x, r))\varphi'(x)\,dx\,dr$의 절댓값이다. 시각 $r$을 정하면 $h \to 0$($h > 0$)일 때 $(\varphi(x) - \varphi(x - h))/h$는 $\varphi'(x)$로 고르게 수렴하고 하나의 유계인 구간 밖에서 $0$이므로
$$
\begin{aligned}
&\int_{\mathbb{R}} F(u(x, r))\varphi'(x)\,dx \\
&= \lim_{h \to 0} \frac{1}{h}\int_{\mathbb{R}} \bigl(F(u(x, r)) \\
&\qquad - F(u(x + h, r))\bigr)\varphi(x)\,dx
\end{aligned}
$$
이다. (3)의 (ii)에 의해 오른쪽의 적분은 크기가 $\Lambda h\operatorname{TV}(f)$ 이하이다. 이것을 $r$로 적분하면 된다.

$R > 0$과 $\delta > 0$에 대하여 $[-R, R]$에서 $\sigma_\delta = w/(|w| + \delta)$, 밖에서 $\sigma_\delta = 0$으로 둔다. $\sigma_\delta$는 상자마다 적분가능하고 $|\sigma_\delta| \le 1$이다. [[mollification-of-integrable-functions|상자마다 적분가능한 함수의 평행이동과 매끄럽게 하기]]의 (2)에 의해 $0 < \varepsilon \le 1$일 때 $\varphi_\varepsilon = \sigma_\delta^{[\varepsilon]}$은 매끄럽고 $|\varphi_\varepsilon| \le 1$이며 $[-R - 1, R + 1]$ 밖에서 $0$이고, $\varepsilon \to 0$일 때 $\int_{-R-1}^{R+1} |\varphi_\varepsilon - \sigma_\delta| \to 0$이다. $w$가 유계이므로 위의 어림에서 극한을 취하면
$$
\int_{-R}^{R} \frac{w^2}{|w| + \delta} \le \Lambda\operatorname{TV}(f)(t - s)
$$
이다. $w^2 \ge w^2 - \delta^2 = (|w| - \delta)(|w| + \delta)$이므로 왼쪽은 $\int_{-R}^{R} |w| - 2R\delta$ 이상이다. $\delta \to 0$, 이어서 $R \to \infty$로 보낸다.

**(5).** (i) $u(x + \ell, t)$의 초깃값은 $f$이므로 축소 (2)에 의해 $u$와 거의 같다. 따라서 $D = \int_0^\ell (u(x, t) - f(x))\,dx$라 하면 모든 정수 $j$에서 $\int_{j\ell}^{(j+1)\ell} (u(x, t) - f(x))\,dx = D$이다. [[smooth-bump-functions|범프 함수]]의 (3)의 $0$에서 $1$까지의 이음 함수 $\sigma$로, 자연수 $N$에 대하여 $\varphi_N(x) = \sigma(x + 1)\,\sigma(N\ell + 1 - x)$라 하자. $\varphi_N$은 $[0, N\ell]$에서 $1$이고 $[-1, N\ell + 1]$ 밖에서 $0$이며, $|\varphi_N| \le 1$이고 $\varphi_N'$은 길이가 $1$인 두 구간 밖에서 $0$이고 $|\varphi_N'| \le 2\sup|\sigma'|$이다. 보존법칙의 약한 해의 (3)에 의해 $\int_{\mathbb{R}} (u(x, t) - f(x))\varphi_N(x)\,dx$는 $N$에 관계없는 수로 눌린다. 이것과 $ND$의 차이는 $[-1, 0]$과 $[N\ell, N\ell + 1]$에서의 적분이므로 역시 $N$에 관계없는 수로 눌린다. 따라서 $|ND|$가 모든 $N$에서 같은 수 이하이고 $D = 0$이다.

(ii) $u$와 $v$의 값을 모두 담는 구간에서의 $F$의 립시츠 상수를 $\Lambda'$이라 하고 $2\Lambda't \le q\ell$인 자연수 $q$를 잡는다. 축소 (1)을 $[0, N\ell]$에 쓰고 (i)을 쓰면 $N\int_0^\ell |u - v|(x, t)\,dx \le (N + q)\int_0^\ell |f - g|$이다. 길이가 $(N + q)\ell$ 이하인 구간에서의 주기함수 $|f - g|$의 적분은 $(N + q)\int_0^\ell |f - g|$ 이하이기 때문이다. $N$으로 나누고 $N \to \infty$로 보낸다.
:::

## 예시와 반례

:::example[등식이 성립하는 경우]
$F(s) = cs$이고 $c \ge 0$이며 $f$가 $[0, 1)$에서 $1$, 나머지에서 $0$이라 합시다. $u(x, t) = f(x - ct)$이고 $\Lambda = c$, $\operatorname{TV}(f) = 2$입니다. $0 \le c(t - s) \le 1$이면 $\int_{\mathbb{R}} |u(x, t) - u(x, s)|\,dx = 2c(t - s)$이므로 (4)가 등식입니다. 전변동도 줄지 않고 그대로 $2$입니다.
:::

:::example[전변동이 실제로 줄어드는 경우]
버거스 방정식에서 $f$가 $(-1, 0)$에서 $1$, $(0, 1)$에서 $-1$, 나머지에서 $0$이라 합시다. [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 예에서 본 해입니다. $x = 0$의 양쪽 값은 $t \le 1$이면 $1$과 $-1$, $t \ge 1$이면 $\frac{1}{t}$과 $-\frac{1}{t}$입니다. $0$에서 올라가고, 두 배만큼 내려오고, 다시 $0$으로 올라가므로 전변동은 $t \le 1$에서 $4$, $t \ge 1$에서 $\frac{4}{t}$입니다.
:::

:::counterexample[약한 해는 최대 원리를 깨뜨릴 수 있다]
[[nonuniqueness-of-weak-solutions|약한 해가 유일하지 않은 예]]에는 초깃값이 $0$인데 시각이 지나면 $\alpha$와 $-\alpha$를 값으로 갖는 버거스 방정식의 약한 해가 있습니다. 초깃값의 범위는 $0$ 하나이고 전변동도 $0$이므로 (1)과 (3)이 모두 깨집니다. 엔트로피 해라는 조건을 약한 해로 바꿀 수 없습니다.
:::

:::counterexample[전변동이 무한하면 시각의 어림이 없다]
$F(s) = s$이고 $f$가 $(0, 1]$에서 $\sin\frac{1}{x}$, 나머지에서 $0$이면 $u(x, t) = f(x - t)$는 엔트로피 해이지만 $\operatorname{TV}(f) = \infty$이므로 (4)를 쓸 수 없습니다. 실제로 $f$와 $\tau$만큼 민 $f$의 차의 적분은 $\tau$의 어떤 상수배로도 눌리지 않습니다. 눌린다면 [[total-variation-on-the-line|함수의 전변동]]의 (7)에 의해 $f$의 연속점에서 $f$와 같은 유계변동함수가 있어야 하는데, $f$는 $0$의 오른쪽에서 $1$과 $-1$ 사이를 끝없이 오갑니다. 이럴 때는 (3)의 (i)을 씁니다.
:::

## 확인 질문

:::check[$f$의 값이 $[0, 1]$에 들고 $F(s) = \frac{1}{2}s^2$이면 $\Lambda$로 무엇을 쓸 수 있는가?]
(1)의 (iii)에 의해 $[0, 1]$에서의 립시츠 상수 $1$을 쓸 수 있습니다. $F$는 $\mathbb{R}$ 전체에서는 립시츠 연속이 아니지만, 해가 초깃값의 범위를 벗어나지 않으므로 그 범위의 빠르기만 중요합니다.
:::

:::check[주기가 $\ell$인 해의 한 주기의 적분은 왜 시각에 따라 변하지 않는가?]
한 주기의 양 끝에서 드나드는 유량이 같기 때문입니다. 증명은 끝점에서의 유량을 직접 견주는 대신, 여러 주기를 한꺼번에 보아 양 끝의 효과가 주기의 개수에 견주어 작다는 것을 썼습니다.
:::
