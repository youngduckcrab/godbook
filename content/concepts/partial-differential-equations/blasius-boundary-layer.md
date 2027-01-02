---
title: 블라시우스의 해
title_en: The Blasius Boundary Layer
aliases: [블라시우스 방정식, 블라시우스 경계층, 평평한 판의 경계층, 판의 마찰 저항, Blasius equation, Blasius profile, flat plate boundary layer, skin friction of a flat plate]
kind: theorem
field: partial-differential-equations
msc: ["34B40", "76D10", "34B15"]
level: grad
summary: 평평한 판 위의 경계층을 주는 3계 상미분방정식의 경계값 문제에 해가 정확히 하나 있다는 것을 증명한다. 초깃값 문제 하나를 풀고 크기를 바꾸면 해가 되고, 벽의 기울기는 그 초깃값 문제의 극한으로 적힌다. 이것으로 판의 마찰력과 층의 두께를 계산한다.
proof: full
requires: [derivative-and-monotonicity, prandtl-boundary-layer-equations, improper-integral, higher-order-equation-as-system, continuously-differentiable-maps-are-locally-lipschitz, maximal-solution, maximal-solution-leaves-compact-sets, uniqueness-on-an-interval, limits-of-monotone-functions, exponential-power-series]
sources:
  - ref: fazio-non-iterative-transformation
    loc: "1절 (p.2), §2.1, 식 (4), (5) (p.4), §3, 식 (6)–(17) (pp.5–7), §4, 식 (21), (24) (pp.8–9)"
    checked: original
    note: "출처는 경계값 문제를 적고, 벽에서의 이계 도함수가 1 인 초깃값 문제를 풀어 크기를 바꾸는 퇴퍼의 방법으로 벽의 기울기를 계산한다. (2)의 식이 이것이다. 예 '수치 계산'의 벽의 기울기는 출처가 퇴퍼와 여러 저자의 값으로 적은 것(p.2)과 같은 수이다. 반례 '벽의 기울기를 잘못 쏘면'과 첫 확인 질문은 출처의 크기 바꾸기 (12), (14), (24)와 같은 계산이다. 출처는 해가 정확히 하나라는 것을 바일이 증명했다고 적는다(p.2). 이계 도함수가 양수라는 것도 바일의 결과로 인용한다(p.8). (1), (3), (4)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
세 번 미분가능한 $f : [0, \infty) \to \mathbb{R}$가 $[0, \infty)$에서
$$
\begin{gathered}
f''' + \frac{1}{2}ff'' = 0, \\
f(0) = f'(0) = 0, \\
\lim_{\eta \to \infty} f'(\eta) = 1
\end{gathered}
$$
을 만족할 때 $f$를 **블라시우스의 해**(Blasius solution)라 하자. $0$에서의 미분계수는 오른쪽 미분계수이다. 다음이 성립한다.

1. (**존재와 유일성**) 블라시우스의 해는 정확히 하나 있다. 이것을 $f$라 하면 $[0, \infty)$에서 $f'' > 0$이고, $\eta > 0$에서 $0 < f'(\eta) < 1$이다.
2. (**초깃값 문제 하나로 구하기**) $[0, \infty)$에서 $G''' + \frac{1}{2}GG'' = 0$, $G(0) = G'(0) = 0$, $G''(0) = 1$인 $G$가 정확히 하나 있다. $G'$은 [[derivative-and-monotonicity|순증가]]이고 유한한 극한 $\kappa = \lim_{s \to \infty} G'(s) > 0$이 있으며
   $$
   \begin{aligned}
   f(\eta) &= \kappa^{-1/2}G(\kappa^{-1/2}\eta), \\
   f''(0) &= \kappa^{-3/2}
   \end{aligned}
   $$
   이다.
3. (**벽의 기울기의 범위**) $0.32 < f''(0) < 0.35$이다.
4. (**멀리서**) $\eta - f(\eta)$는 단조증가이고 유한한 극한 $\beta > 0$으로 수렴한다. 모든 $\eta \ge 0$에서
   $$
   \begin{aligned}
   &f''(\eta) \\
   &\ \le f''(0)\exp\Bigl(\frac{\beta\eta}{2} - \frac{\eta^2}{4}\Bigr)
   \end{aligned}
   $$
   이다. $\eta \to \infty$일 때 $\eta(1 - f'(\eta)) \to 0$이고
   $$
   \int_0^\infty f'(1 - f')\,d\eta = 2f''(0)
   $$
   이다.
5. (**판 위의 흐름**) $U, \nu, \rho > 0$이고 $\mu = \rho\nu$라 하자. $x > 0$, $y > 0$에서
   $$
   \begin{gathered}
   \eta = y\sqrt{\frac{U}{\nu x}}, \quad u = Uf'(\eta), \\
   v = \frac{1}{2}\sqrt{\frac{\nu U}{x}}\,\bigl(\eta f'(\eta) - f(\eta)\bigr)
   \end{gathered}
   $$
   로 두면 $(u, v)$는 바깥 속도가 상수 $U$인 [[prandtl-boundary-layer-equations|프란틀의 경계층 방정식]]을 만족한다. $x > 0$마다 $y \to 0^+$일 때 $u, v \to 0$이고 $y \to \infty$일 때 $u \to U$, $v \to \frac{\beta}{2}\sqrt{\nu U/x}$이다. 벽의 마찰력은
   $$
   \begin{aligned}
   \tau(x) &= \lim_{y \to 0^+}\mu\,\partial_yu(x, y) \\
   &= f''(0)\,\mu U\sqrt{\frac{U}{\nu x}}
   \end{aligned}
   $$
   이다. $L > 0$이고 $R_L = UL/\nu$이면 [[improper-integral|이상적분]]으로
   $$
   \int_0^L \tau(x)\,dx = \frac{2f''(0)}{\sqrt{R_L}}\,\rho U^2L
   $$
   이다.
:::

:::english
A three times differentiable $f : [0, \infty) \to \mathbb{R}$ is called a Blasius solution if on $[0, \infty)$ it satisfies $f''' + \frac{1}{2}ff'' = 0$, $f(0) = f'(0) = 0$ and $\lim_{\eta \to \infty} f'(\eta) = 1$. Derivatives at $0$ are right derivatives. The following hold.

1. (Existence and uniqueness) There is exactly one Blasius solution. Calling it $f$, we have $f'' > 0$ on $[0, \infty)$ and $0 < f'(\eta) < 1$ for $\eta > 0$.
2. (Finding it from one initial value problem) There is exactly one $G$ with $G''' + \frac{1}{2}GG'' = 0$ on $[0, \infty)$, $G(0) = G'(0) = 0$, $G''(0) = 1$. The function $G'$ is strictly increasing with a finite limit $\kappa = \lim_{s \to \infty} G'(s) > 0$, and $f(\eta) = \kappa^{-1/2}G(\kappa^{-1/2}\eta)$, $f''(0) = \kappa^{-3/2}$.
3. (A range for the slope at the wall) $0.32 < f''(0) < 0.35$.
4. (Far away) The function $\eta - f(\eta)$ is increasing and converges to a finite limit $\beta > 0$. For all $\eta \ge 0$ we have $f''(\eta) \le f''(0)\exp(\frac{\beta\eta}{2} - \frac{\eta^2}{4})$. As $\eta \to \infty$, $\eta(1 - f'(\eta)) \to 0$, and $\int_0^\infty f'(1 - f')\,d\eta = 2f''(0)$.
5. (The flow over a plate) Let $U, \nu, \rho > 0$ and $\mu = \rho\nu$. For $x > 0$, $y > 0$ put $\eta = y\sqrt{U/(\nu x)}$, $u = Uf'(\eta)$, $v = \frac{1}{2}\sqrt{\nu U/x}\,(\eta f'(\eta) - f(\eta))$. Then $(u, v)$ satisfies Prandtl's boundary-layer equations with constant outer velocity $U$. For each $x > 0$ we have $u, v \to 0$ as $y \to 0^+$, and $u \to U$, $v \to \frac{\beta}{2}\sqrt{\nu U/x}$ as $y \to \infty$. The wall friction is $\tau(x) = \lim_{y \to 0^+}\mu\,\partial_yu(x, y) = f''(0)\,\mu U\sqrt{U/(\nu x)}$. If $L > 0$ and $R_L = UL/\nu$, then, as an improper integral, $\int_0^L \tau(x)\,dx = \frac{2f''(0)}{\sqrt{R_L}}\,\rho U^2L$.
:::

## 직관

경계값 문제는 대개 초깃값 문제보다 어렵습니다. 벽에서 $f$와 $f'$은 알지만 $f''$은 모르고, 대신 무한히 먼 곳의 조건이 하나 있습니다. 보통은 $f''(0)$을 이리저리 바꾸어 쏘아 보며 과녁을 맞힙니다. 블라시우스의 방정식에서는 한 번만 쏘면 됩니다. 길이를 $\lambda$배, 높이를 $\lambda$배로 바꾸면 해가 다시 해가 되므로, 어떤 기울기로 쏘았든 도착한 높이 $\kappa$를 보고 크기를 바꾸어 과녁에 맞출 수 있습니다.

해의 모양은 방정식을 $f''$에 대한 일계 방정식으로 읽으면 보입니다. $f''$의 비율은 늘 $-\frac12f$입니다. $f''$은 양수로 시작해 부호를 바꾸지 못하고, $f$가 커질수록 빠르게 줄어듭니다. 멀리서 $f$는 거의 $\eta$이므로 $f''$은 $e^{-\eta^2/4}$처럼 줍니다. 그래서 층의 바깥에서는 속도가 금세 $U$가 됩니다.

$v$가 멀리서 $0$으로 가지 않는 것이 이상해 보일 수 있습니다. 벽 가까이에서 느려진 유체가 자리를 차지하므로 바깥의 유체는 조금 위로 밀려납니다. 상수 $\beta$가 그 밀려난 두께를 잽니다. $v$의 크기는 $\sqrt{\nu}$에 비례하므로 점성이 작으면 작습니다.

(1)–(4)는 상미분방정식에 대한 정리이고 빈틈이 없습니다. (5)는 그 해가 프란틀의 경계층 방정식을 만족한다는 것까지입니다. 진짜 나비에–스토크스 방정식의 흐름이 이 흐름에 가깝다는 것은 여기서 증명한 것이 아닙니다.

:::figure{name="blasius-boundary-layer" alt="위는 판을 따라 오른쪽으로 갈수록 두꺼워지는 경계층과 한 곳의 속도 분포이다. 속도는 판에서 0이고 위로 갈수록 바깥 속도에 가까워진다. 아래는 0에서 1로 커지는 f의 도함수와 0으로 줄어드는 이계도함수의 그래프이다."}
위는 $U = 1$일 때의 흐름입니다. $x$나 $\nu$를 네 배로 하면 층은 두 배로 두꺼워집니다. 높이를 $\eta$로 재면 어느 곳의 속도든 아래의 $f'$ 하나가 됩니다. $f'$과 $f''$은 수치로 계산한 것이고 층의 가장자리는 $\eta \approx 4.91$로 잡았습니다.
:::

## 증명

:::idea
$f''$은 $e^{\frac12\int f}$를 곱하면 상수가 된다. 이것으로 부호와 크기를 읽는다. 초깃값 $G''(0) = 1$인 문제를 풀어 $G'$의 극한이 유한함을 보이고, 크기를 바꾸어 멀리서의 조건을 맞춘다.
:::

:::hint
$f$가 해이고 $m > 0$이면 $g(s) = m^{-1}f(m^{-1}s)$도 같은 방정식을 만족한다. $g''(0) = 1$이 되게 $m$을 고른다.
:::

:::hint
$0 \le G'' \le 1$에서 $G \le s^2/2$를 얻고, 이것을 다시 $G'' = \exp(-\frac12\int_0^sG)$에 넣으면 아래쪽 어림이 나온다.
:::

:::proof
**2의 첫 부분: $G$의 존재와 유일성.** $(G, G', G'')$에 대한 연립방정식 $x_1' = x_2$, $x_2' = x_3$, $x_3' = -\frac12x_1x_3$을 생각하자([[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 (2), (3)). 오른쪽은 다항식이므로 [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 국소 립시츠]]의 (3)에 의해 국소 립시츠이고, $s = 0$에서 $(0, 0, 1)$을 지나는 [[maximal-solution|최대 해]]가 열린구간 $J$ 위에 있다. $s \in J$, $s \ge 0$에서 미분하면 $(G''e^{\frac12\int_0^sG})' = 0$이므로
$$
G''(s) = \exp\Bigl(-\frac12\int_0^sG\Bigr) > 0 \quad (*)
$$
이다. 따라서 $G' \ge 0$, $G \ge 0$이고, 다시 $(*)$에 의해 $0 < G'' \le 1$, $0 \le G' \le s$, $0 \le G \le s^2/2$이다. $J$가 위로 유계이면 해가 $s \ge 0$에서 유계가 되어 [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]의 (4)의 (i)에 어긋난다. 그러므로 $[0, \infty) \subseteq J$이다. $[0, \infty)$ 위의 해가 하나뿐인 것은 [[uniqueness-on-an-interval|구간 전체에서의 유일성]]의 (2)이다.

**$G$의 어림과 $\kappa$.** $\int_0^sG \le s^3/6$이므로 $(*)$에 의해 $G''(s) \ge e^{-s^3/12} \ge 1 - \frac{s^3}{12}$이다. 차례로 적분하면 $s \ge 0$에서
$$
\begin{aligned}
G'(s) &\ge s - \frac{s^4}{48}, \\
G(s) &\ge \frac{s^2}{2} - \frac{s^5}{240}, \\
\frac12\int_0^sG &\ge \frac{s^3}{12} - \frac{s^6}{2880}
\end{aligned}
$$
이다. 특히 $G'(2) \ge \frac53$, $G(2) \ge \frac{28}{15}$, $\frac12\int_0^2G \ge \frac{29}{45}$이다. $G'$은 단조증가이므로 $s \ge 2$에서 $G(s) \ge \frac{28}{15} + \frac53(s - 2)$이고, $r = s - 2$로 쓰면 $(*)$에 의해
$$
\begin{aligned}
&G''(s) \le e^{-29/45}\varphi(r), \\
&\varphi(r) = \exp\Bigl(-\frac{14}{15}r - \frac{5}{12}r^2\Bigr)
\end{aligned} \quad (**)
$$
이다. 그러므로 $\int_2^sG''$은 $s$와 관계없는 수로 눌리고, 순증가인 $G'$은 유한한 극한 $\kappa > 0$을 갖는다([[limits-of-monotone-functions|단조함수의 극한]]의 (3)).

**1, 2의 증명.** $f(\eta) = \kappa^{-1/2}G(\kappa^{-1/2}\eta)$로 두면 $f' = \kappa^{-1}G'$, $f'' = \kappa^{-3/2}G''$, $f''' = \kappa^{-2}G'''$이고 오른쪽의 값은 $\kappa^{-1/2}\eta$에서의 것이다. $ff'' = \kappa^{-2}GG''$이므로 방정식이 성립하고, $f'$은 $\kappa^{-1}\kappa = 1$로 수렴한다. $f'' > 0$이므로 $f'$은 $0$에서 시작해 순증가하며 $1$로 가고, $\eta > 0$에서 $0 < f' < 1$이다.

거꾸로 $f$가 블라시우스의 해이고 $\lambda = f''(0)$이라 하자. 위와 같이 $f'' = \lambda\exp(-\frac12\int_0^\eta f)$이다. $\lambda \le 0$이면 $f'' \le 0$이어서 $f' \le 0$이므로 $f'$이 $1$로 갈 수 없다. 그래서 $\lambda > 0$이다. $m = \lambda^{1/3}$, $g(s) = m^{-1}f(m^{-1}s)$로 두면 $g''' + \frac12gg'' = m^{-4}(f''' + \frac12ff'') = 0$이고 $g(0) = g'(0) = 0$, $g''(0) = m^{-3}\lambda = 1$이므로 $g = G$이다. $f'(\eta) = m^2G'(m\eta)$의 극한이 $1$이므로 $m^2\kappa = 1$이다. 곧 $m = \kappa^{-1/2}$이고 $f$는 위의 것이며 $f''(0) = m^3 = \kappa^{-3/2}$이다.

**3의 증명.** (아래쪽에서 $\kappa$ 누르기) $\kappa \ge \int_0^Se^{-s^3/12}\,ds$가 모든 $S > 0$에서 성립한다. 지수함수의 [[exponential-power-series|급수]]를 네 항에서 자르면 $z \ge 0$에서 $e^{-z} \ge 1 - z + \frac{z^2}{2} - \frac{z^3}{6}$이므로
$$
\begin{aligned}
&\int_0^2e^{-s^3/12}\,ds \\
&\ \ge 2 - \frac{1}{3} + \frac{4}{63} - \frac{4}{405} > 1.7202
\end{aligned}
$$
이다. $s \ge 2$에서 $e^{-s^3/12}$은 볼록하다. 이계 도함수가 $(\frac{s^4}{16} - \frac{s}{2})e^{-s^3/12}$이기 때문이다. 볼록한 함수의 길이 $1$인 구간 위의 적분은 가운데 점의 값 이상이므로
$$
\begin{aligned}
&\int_2^4e^{-s^3/12}\,ds \ge e^{-125/96} + e^{-343/96} \\
&\quad > 0.271 + 0.028
\end{aligned}
$$
이다. 그러므로 $\kappa > 2.019$이고 $f''(0) < 2.019^{-3/2} < 0.35$이다.

(위쪽에서 $\kappa$ 누르기) $0 \le s \le 2$에서 $z = \frac{s^3}{12} - \frac{s^6}{2880}$은 $0$ 이상이고 $G'' \le e^{-z} \le 1 - z + \frac{z^2}{2}$이다. $z^2 \le \frac{s^6}{144}$이므로
$$
\begin{aligned}
G'(2) &\le 2 - \frac13 + \frac{2}{315} + \frac{4}{63} \\
&< 1.737
\end{aligned}
$$
이다. $\varphi'' = \bigl((\frac{14}{15} + \frac56r)^2 - \frac56\bigr)\varphi > 0$이므로 $\varphi$는 볼록하고, 길이 $\frac12$인 네 구간에서 적분은 사다리꼴의 넓이 이하이다. $r \ge 2$에서는 $\varphi(r) \le \varphi(2)e^{-\frac{13}{5}(r - 2)}$이다. 그래서
$$
\begin{aligned}
&\int_0^\infty\varphi \\
&\ \le \tfrac12\bigl(\tfrac12 + \varphi(\tfrac12) + \varphi(1) + \varphi(\tfrac32) \\
&\qquad + \tfrac12\varphi(2)\bigr) + \tfrac{5}{13}\varphi(2) \\
&\ < 0.73
\end{aligned}
$$
이다. $\varphi(\frac12) < 0.5651$, $\varphi(1) < 0.2593$, $\varphi(\frac32) < 0.0966$, $\varphi(2) < 0.0293$을 넣은 것이다. $e^{-29/45} < 0.525$이므로 $(**)$에 의해 $\kappa < 1.737 + 0.525 \cdot 0.73 < 2.121$이고 $f''(0) > 2.121^{-3/2} > 0.32$이다.

**4의 증명.** $(\eta - f)' = 1 - f' \ge 0$이므로 $\eta - f$는 단조증가이고 $0$에서 $0$이다. $s \ge 2$에서 $(**)$에 의해 $G'' \le e^{-\frac{14}{15}(s - 2)}$이므로 $0 \le \kappa - G'(s) \le \frac{15}{14}e^{-\frac{14}{15}(s - 2)}$이다. 그러므로 양수 $C$, $c$가 있어 $0 \le 1 - f'(\eta) \le Ce^{-c\eta}$이다. 따라서 $\eta(1 - f') \to 0$이고 $\eta - f = \int_0^\eta(1 - f')$은 유계이며 유한한 극한 $\beta$로 간다. $1 - f'(0) = 1$이고 $f'$은 연속이므로 $\beta > 0$이다.

$f(s) \ge s - \beta$이므로 $\int_0^\eta f \ge \frac{\eta^2}{2} - \beta\eta$이고, $f'' = f''(0)\exp(-\frac12\int_0^\eta f)$에서 적힌 어림이 나온다. 마지막으로
$$
\begin{aligned}
\bigl(f(1 - f')\bigr)' &= f'(1 - f') - ff'' \\
&= f'(1 - f') + 2f'''
\end{aligned}
$$
을 $0$부터 $\eta$까지 적분한다. $0 \le f(1 - f') \le \eta(1 - f') \to 0$이고 $f''(\eta) \to 0$이므로 $\int_0^\infty f'(1 - f') = 2f''(0)$이다.

**5의 증명.** 경계층 방정식과 벽, 멀리서의 $u$의 조건은 프란틀의 경계층 방정식의 (4)의 (ii)이다. $\eta f' - f = (\eta - f) - \eta(1 - f')$은 (4)에 의해 $\beta$로 수렴하므로 $v$의 극한이 나온다. $\partial_yu = U\sqrt{U/(\nu x)}\,f''(\eta)$에서 $y \to 0^+$로 보내면 $\tau$의 식이다. $\int_\varepsilon^Lx^{-1/2}\,dx = 2(\sqrt{L} - \sqrt{\varepsilon})$이므로 $\varepsilon \to 0^+$일 때
$$
\begin{aligned}
&\int_0^L\tau(x)\,dx \\
&\ = 2f''(0)\,\rho\nu U\sqrt{\frac{UL}{\nu}} \\
&\ = 2f''(0)\,\rho U^2L\sqrt{\frac{\nu}{UL}}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[수치 계산]
$G$의 초깃값 문제를 수치로 풀면 $\kappa \approx 2.08541$이고 $f''(0) \approx 0.33206$, $\beta \approx 1.7208$입니다. 증명된 것은 (3)의 범위이고, 여기의 자릿수는 계산한 값입니다.

| $\eta$ | $f'(\eta)$ | $f''(\eta)$ |
|---|---|---|
| $0$ | $0$ | $0.3321$ |
| $1$ | $0.3298$ | $0.3230$ |
| $2$ | $0.6298$ | $0.2668$ |
| $3$ | $0.8460$ | $0.1614$ |
| $4$ | $0.9555$ | $0.0642$ |
| $5$ | $0.9915$ | $0.0159$ |
| $6$ | $0.9990$ | $0.0024$ |

$f' = 0.99$가 되는 곳은 $\eta \approx 4.91$입니다.
:::

:::example[바람을 맞는 얇은 판]
속도 $U = 10\ \mathrm{m/s}$의 바람이 얇은 판을 따라 붑니다. 공기의 $\nu = 1.5 \times 10^{-5}\ \mathrm{m^2/s}$, $\rho = 1.2\ \mathrm{kg/m^3}$라 합시다. 앞쪽 끝에서 $x = 1\ \mathrm{m}$인 곳에서 속도가 $0.99U$가 되는 높이는 $4.91\sqrt{\nu x/U} \approx 6.0\ \mathrm{mm}$입니다.

$L = 1\ \mathrm{m}$이면 $R_L \approx 6.7 \times 10^5$이고, 폭 $1\ \mathrm{m}$의 한쪽 면이 받는 마찰력은 $0.664\,\rho U^2L/\sqrt{R_L} \approx 0.098\ \mathrm{N}$입니다. 이 값은 흐름이 끝까지 이 해의 모양으로 가지런하다고 보았을 때의 것입니다.
:::

:::example[운동량으로 다시 보기]
$\int_0^\infty u(U - u)\,dy = U^2\sqrt{\nu x/U}\int_0^\infty f'(1 - f')\,d\eta$이고, (4)에 의해 이것은 $2f''(0)U^2\sqrt{\nu x/U}$입니다. $x = L$에서 밀도를 곱하면 $2f''(0)\rho U^2L/\sqrt{R_L}$이 되어 (5)의 마찰력과 같습니다. 판이 잃게 한 운동량이 판이 받은 힘입니다.
:::

:::counterexample[벽의 기울기를 잘못 쏘면]
$f(0) = f'(0) = 0$, $f''(0) = \lambda > 0$인 해는 모두 $[0, \infty)$에서 있고 $f'$은 $\lambda^{2/3}\kappa$로 수렴합니다. $\lambda = 1$이면 극한은 $\kappa \approx 2.09$로 $1$의 두 배가 넘습니다. 방정식과 벽의 조건만으로는 해가 정해지지 않고, 멀리서의 조건이 $\lambda$를 하나로 정합니다.
:::

:::counterexample[앞쪽 끝의 마찰력]
$\tau(x)$는 $x \to 0^+$일 때 끝없이 커집니다. 그래도 $x^{-1/2}$의 이상적분이 수렴하므로 전체의 힘은 유한합니다. 앞쪽 끝의 바로 곁에서는 경계층 어림을 믿을 수 없으므로, 끝없이 커지는 마찰력을 실제의 값으로 읽으면 안 됩니다.
:::

## 역사와 맥락

출처는 블라시우스가 해의 존재와 유일성을 걱정하지 않고 $f''(0)$의 값을 구하려 했고, 급수와 멀리서의 전개를 이어 $0.3315$와 $0.33175$ 사이라는 잘못된 범위를 얻었다고 적습니다. 몇 해 뒤 퇴퍼가 초깃값 문제를 수치로 풀어 $0.33206$을 얻었고, 해가 정확히 하나라는 것은 바일이 증명했습니다(Fazio, p.2).

## 확인 질문

:::check[$a > 0$이라 하자. 방정식과 벽의 조건은 같고 $\eta \to \infty$일 때 $f' \to a$인 해는 몇 개이고, $f''(0)$은 얼마인가?]
정확히 하나이고 $f''(0) = a^{3/2}\kappa^{-3/2}$입니다. $f''(0) = \lambda$인 해의 $f'$은 $\lambda^{2/3}\kappa$로 수렴하므로 $\lambda^{2/3}\kappa = a$를 풀면 됩니다. $\lambda \le 0$이면 $f' \le 0$이어서 양수 $a$로 갈 수 없습니다.
:::

:::check[판의 길이를 네 배로 늘이면 한쪽 면의 마찰력은 몇 배가 되는가? 왜 네 배가 아닌가?]
(5)의 힘은 $L/\sqrt{R_L}$, 곧 $\sqrt{L}$에 비례하므로 두 배입니다. 뒤쪽으로 갈수록 층이 두꺼워져 벽에서의 속도의 기울기가 작아지므로, 뒤쪽의 판은 앞쪽보다 적게 끌립니다.
:::
