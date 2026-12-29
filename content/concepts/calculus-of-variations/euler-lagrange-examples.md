---
title: 오일러–라그랑주 방정식의 예
title_en: Examples of the Euler–Lagrange Equation
aliases: [오일러–라그랑주 방정식의 예, 평면의 최단 그래프, 굴절 법칙, 상반평면의 원호, examples of the Euler-Lagrange equation, shortest graph, law of refraction]
kind: proposition
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 여섯 범함수에 오일러–라그랑주 방정식을 쓴다. 선분, 포물선, 중심이 축 위에 있는 원호, 굴절 법칙을 만족하는 그래프가 유일한 최소임을 볼록성으로 증명하고, 해가 없는 경우와 모든 함수가 해인 경우를 본다.
requires: [variational-functional, piecewise-c1-function, weak-and-strong-minimum, euler-lagrange-equation, convex-lagrangian-sufficiency, convexity-by-derivatives, natural-logarithm, exponential-function, rules-for-k-times-continuously-differentiable-maps, k-times-continuously-differentiable, continuously-differentiable, archimedean-property]
proof: full
sources:
  - ref: chua-variational-principles
    loc: "평면의 측지선 예 (원고 624–694행), First integrals 소절의 굴절률 예 (731–771행), 최소 작용의 예 (773–799행), 평면의 측지선이 최소라는 예 (1478–1489행)"
    checked: original
    note: "(1)의 선분과 그것이 최소라는 것, 그리고 (4)와 견줄 예가 있는 자리이다. 출처의 굴절률은 높이의 함수이고, (4)의 n 은 가로 좌표 x 의 함수라 쓰는 첫 적분이 다르다. 굴절률과 최소 작용의 두 예의 답도 (2)처럼 포물선이지만 피적분함수가 다르다. 이 항목의 최소성은 모두 볼록성으로 따로 증명했다."
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "Theorem 2.11 (p.6), Theorem 4.3 (p.12)"
    checked: original
    note: "여기서 쓰는 방정식과 볼록이면 최소라는 정리의 출처이다. (3)은 로그로 바꾸어 볼록한 문제로 만든 뒤 이 정리를 쓴다."
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "§2의 Definition 2.1과 그 뒤 문단 (pp.6–7), §4의 Corollary 4.1 (p.13)"
    checked: original
    note: "출처는 피적분함수에 전미분을 더해도 끝값이 정해진 문제가 바뀌지 않는다는 것을 쓴다. (6)의 $y + xp$ 는 그런 전미분 하나이다. Corollary 4.1 은 피적분함수가 x 에 대해 일차일 때 바이어슈트라스 조건이 최소의 필요충분조건이라는 것이고, (2)의 라그랑지언이 그런 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라그랑지언, 정의역 $\Omega$, $\mathfrak{J}_L$, 변분 문제와 허용함수는 [[variational-functional|변분 문제와 범함수]]의 것이고, 꺾인 점은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이다. 전역 최소, 약한 극소와 "엄격한"은 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이고, 적분 꼴과 극값곡선은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이다. $a < b$이고 $A$, $B$는 실수이다. "최소"는 $L$, $a$, $b$, $A$, $B$의 변분 문제에서의 전역 최소이다.

1. (그래프의 길이) $\Omega = \mathbb{R}^3$, $L(x, y, p) = \sqrt{1 + p^2}$이라 하자. 적분 꼴을 만족하는 함수는 정확히 $[a, b]$ 위의 일차함수 $y(x) = mx + k$($m$, $k$는 실수)이다. $(a, A)$와 $(b, B)$를 잇는 선분이 엄격한 최소이다.
2. (포물선) $\kappa$가 실수이고 $\Omega = \mathbb{R}^3$, $L(x, y, p) = \tfrac{1}{2}p^2 + \kappa y$라 하자. 적분 꼴을 만족하는 함수는 정확히 $y(x) = \tfrac{\kappa}{2}x^2 + mx + k$($m$, $k$는 실수)이다. 엄격한 최소는
   $$
   \begin{aligned}
   y_0(x) = {} &A + \frac{B - A}{b - a}(x - a) \\
   &- \frac{\kappa}{2}(x - a)(b - x)
   \end{aligned}
   $$
   이다.
3. (중심이 축 위에 있는 원호) $\Omega = \{(x, y, p) \in \mathbb{R}^3 : y > 0\}$, $L(x, y, p) = \dfrac{\sqrt{1 + p^2}}{y}$이고 $A$, $B > 0$이라 하자. $m = \dfrac{b^2 + B^2 - a^2 - A^2}{2(b - a)}$, $r = \sqrt{(a - m)^2 + A^2}$으로 두면, $y_0(x) = \sqrt{r^2 - (x - m)^2}$은 $[a, b]$에서 정해지는 허용함수이고 극값곡선이며 엄격한 최소이다. 그 그래프는 중심이 $(m, 0)$이고 반지름이 $r$인 원의 호이다.
4. (굴절 법칙) $I$가 $[a, b]$를 포함하는 열린구간이고 $n : I \to \mathbb{R}$가 [[continuously-differentiable|연속미분가능]]하며 늘 $n > 0$이라 하자. $\Omega = I \times \mathbb{R} \times \mathbb{R}$, $L(x, y, p) = n(x)\sqrt{1 + p^2}$이다.
   - (i) $y \in \mathsf{PC}^1[a, b]$가 적분 꼴을 만족하는 것은 정확히, 실수 $\sigma$가 있어 꺾인 점이 아닌 모든 $x$에서
     $$
     n(x)\,\frac{y'(x)}{\sqrt{1 + y'(x)^2}} = \sigma
     $$
     일 때이다. 이때 $[a, b]$의 모든 $x$에서 $|\sigma| < n(x)$이고 $y$는 꺾인 점이 없으며 $y'(x) = \dfrac{\sigma}{\sqrt{n(x)^2 - \sigma^2}}$이다.
   - (ii) (i)을 만족하는 허용함수는 엄격한 최소이다. 그런 허용함수가 없으면 약한 극소도 없다.
   - (iii) $[a, b] = [0, 1]$, $I = (-1, 2)$, $n(x) = 1 + x$이고 $|B - A| \ge \sqrt{3}$이면 (i)을 만족하는 허용함수가 없고, 따라서 약한 극소가 없다.
5. (해가 거의 없는 경우) $\Omega = \mathbb{R}^3$, $L(x, y, p) = y^2$이라 하자. 적분 꼴을 만족하는 함수는 상수함수 $0$뿐이다. $A \ne 0$이거나 $B \ne 0$이면 이 변분 문제에는 약한 극소가 없고, 허용함수에서의 $\mathfrak{J}_L$의 값의 하한은 $0$이며 이 값을 주는 허용함수는 없다.
6. (모든 함수가 해인 경우) $\Omega = \mathbb{R}^3$, $L(x, y, p) = y + xp$라 하자. $[a, b]$에서 연속미분가능한 모든 함수가 극값곡선이고, 모든 허용함수 $y$에서 $\mathfrak{J}_L(y) = bB - aA$이다.
:::

:::english
(1) For $L=\sqrt{1+p^2}$ the solutions of the integral form are exactly the affine functions, and the segment is the strict minimum. (2) For $L=\frac12p^2+\kappa y$ they are the functions $\frac\kappa2x^2+mx+k$, and the one with the given end values is the strict minimum. (3) For $L=\sqrt{1+p^2}/y$ on $y>0$ with $A,B>0$, the arc $y_0=\sqrt{r^2-(x-m)^2}$ of the circle centred on the $x$-axis through the two points is an extremal and the strict minimum. (4) For $L=n(x)\sqrt{1+p^2}$ with $n>0$ continuously differentiable, the integral form says that $n\,y'/\sqrt{1+y'^2}$ is a constant $\sigma$; then $|\sigma|<n$, $y$ has no corners, and such an admissible $y$ is the strict minimum. If there is none, there is no weak minimum; this happens for $n=1+x$ on $[0,1]$ when $|B-A|\ge\sqrt3$. (5) For $L=y^2$ only the zero function satisfies the integral form; if $(A,B)\ne(0,0)$ there is no weak minimum, and the infimum is $0$ and is not attained. (6) For $L=y+xp$ every continuously differentiable function is an extremal and $\mathfrak{J}_L(y)=bB-aA$ for all admissible $y$.
:::

## 직관

앞의 네 문제는 푸는 순서가 같습니다. 오일러–라그랑주 방정식으로 후보를 찾고, 볼록성으로 그것이 최소임을 확인합니다.

(1)에서 $L$은 $y$에 무관하므로 $L_p$가 상수이고, 따라서 기울기가 상수입니다. (4)는 (1)에 자리마다 다른 값 $n(x)$를 곱한 것입니다. $n$이 큰 곳에서는 같은 길이에 값이 더 듭니다. 그래프의 접선이 $x$축과 이루는 각을 $\alpha$라 하면 $\dfrac{y'}{\sqrt{1 + (y')^2}} = \sin\alpha$이므로 식은 $n\sin\alpha = \sigma$입니다. $n$을 매질의 굴절률로 읽으면 빛의 굴절 법칙입니다. $\sigma \ne 0$이면 $n$이 큰 곳에서 더 완만하고, $n$이 작은 곳에서 더 가파릅니다.

(3)의 $L$은 $y$로 나눈 길이입니다. 축에 가까울수록 값이 많이 들므로 가장 싼 길은 위로 부풀어 오릅니다. 이 $L$은 $(y, p)$에 대해 볼록하지 않지만, $y$ 대신 $\ln y$를 미지함수로 삼으면 볼록해집니다. 이 $L$로 재는 길이는 상반평면의 쌍곡 길이이고, 그래프가 아닌 곡선까지 견주는 결과는 [[shortest-curves-in-the-half-plane|상반평면의 최단 곡선]]에 있습니다.

(5)와 (6)은 양쪽 끝의 경우입니다. 방정식이 너무 강해 끝점의 값을 맞출 수 없기도 하고, 아무것도 말하지 않기도 합니다.

## 증명

:::idea
(1), (2), (4)는 $F(x, q) + G(x, u)$ 꼴이고 $F$가 $q$에 대해 순볼록이다. (3)은 $u = \ln y$로 바꾸면 순볼록한 라그랑지언의 문제가 된다. (5)와 (6)은 정의에 직접 넣는다.
:::

:::hint
(3)에서 $y = e^u$으로 두면 $\dfrac{\sqrt{1 + (y')^2}}{y} = \sqrt{e^{-2u} + (u')^2}$이다.
:::

:::hint
(4)의 (iii)에서는 $x = 0$을 넣어 $|\sigma| < 1$을 얻고, $\int_0^1 y'$을 위에서 누른다.
:::

:::proof
"볼록 (n)"은 [[convex-lagrangian-sufficiency|볼록 라그랑지언과 최소]]의 번호이고, "E–L (n)"은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 번호이며, "조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다. $w(q) = \sqrt{1 + q^2}$으로 둔다. $w'(q) = \dfrac{q}{\sqrt{1 + q^2}}$이고 $w''(q) = (1 + q^2)^{-3/2} > 0$이므로 [[convexity-by-derivatives|도함수와 볼록함수]]의 (4)에 의해 $w$는 순볼록이다. 또 $|w'(q)| < 1$이고, 실수 $\tau$에 대하여 $w'(q) = \tau$이면 $|\tau| < 1$이고 $q = \dfrac{\tau}{\sqrt{1 - \tau^2}}$이다.

**(1).** $L_y = 0$이므로 적분 꼴은 꺾인 점이 아닌 모든 $x$에서 $w'(y'(x)) = c$라는 것이다. 그러면 $y'(x)$는 $c$로 정해지는 수 $m$이고, 조각 (6)에 의해 $y(x) - mx$는 상수함수이다. 거꾸로 일차함수에서는 $w'(y')$이 상수이다. 끝점의 값이 $A$, $B$인 일차함수가 선분이고, $F = w(q)$, $G = 0$으로 볼록 (4)의 (i)과 (3)을 쓰면 엄격한 최소이다.

**(2).** $L_y = \kappa$, $L_p = p$이므로 적분 꼴은 꺾인 점이 아닌 모든 $x$에서 $y'(x) = c + \kappa(x - a)$라는 것이다. 조각 (6)에 의해 $y$는 $\tfrac{\kappa}{2}x^2 + mx + k$ 꼴이고, 거꾸로 이런 함수는 $y'(x) = y'(a) + \kappa(x - a)$를 만족한다. $y_0$은 이 꼴이고 $y_0(a) = A$, $y_0(b) = B$이다. $\tfrac{1}{2}q^2$은 순볼록이고 $\kappa u$는 볼록이므로 볼록 (4)의 (i)과 (3)에 의해 $y_0$은 엄격한 최소이다.

**(3).** $L$의 편도함수는 $\Omega$에서 연속이므로 $L$은 라그랑지언이다. $m$의 정의에 의해 $(b - m)^2 + B^2 - (a - m)^2 - A^2 = b^2 + B^2 - a^2 - A^2 - 2m(b - a) = 0$이므로
$$
\begin{aligned}
r^2 &= (a - m)^2 + A^2 \\
&= (b - m)^2 + B^2
\end{aligned}
$$
이다. $x \in [a, b]$이면 $(x - m)^2$은 $(a - m)^2$과 $(b - m)^2$ 가운데 큰 것 이하이므로 $r^2$보다 작다. 따라서 $y_0$은 $[a, b]$에서 정해지고 양수이며, $y_0(a) = A$, $y_0(b) = B$이고 연속미분가능하다. $y_0$은 허용함수이다.

$M(x, u, v) = \sqrt{e^{-2u} + v^2}$을 $\mathbb{R}^3$ 위의 라그랑지언으로 본다. 근호 안이 양수이므로 $M$은 두 번 연속미분가능하다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2), (6), [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (iii)). $\omega = e^{-u}$으로 쓰고 편도함수를 $M$의 값으로 나타내면
$$
\begin{gathered}
M_u = -\frac{\omega^2}{M}, \quad M_v = \frac{v}{M}, \\
M_{vv} = \frac{\omega^2}{M^3}, \quad M_{uv} = \frac{\omega^2 v}{M^3}, \\
M_{uu} = \frac{\omega^2(\omega^2 + 2v^2)}{M^3}
\end{gathered}
$$
이다. 따라서 $M_{vv} > 0$이고
$$
\begin{aligned}
&M_{uu}M_{vv} - M_{uv}^2 \\
&\quad = \frac{\omega^4(\omega^2 + v^2)}{M^6} = \frac{\omega^4}{M^4} > 0
\end{aligned}
$$
이다. 볼록 (4)의 (ii)에 의해 $M$은 $(u, v)$에 대해 순볼록이다.

$y$가 $L$의 문제의 허용함수이면 [[natural-logarithm|자연로그]]와의 합성 $u = \ln y$는 조각 (8)의 (iii)에 의해 $\mathsf{PC}^1[a, b]$에 들고, 꺾인 점이 아닌 점에서 $u' = y'/y$이다. 그러므로
$$
\begin{aligned}
M(x, u, u') &= \sqrt{\frac{1}{y^2} + \frac{(y')^2}{y^2}} \\
&= L(x, y, y')
\end{aligned}
$$
이고 $\mathfrak{J}_M(u) = \mathfrak{J}_L(y)$이다. $u$는 끝점의 값이 $\ln A$, $\ln B$인 $M$의 문제의 허용함수이다. 거꾸로 이런 $u$에서 [[exponential-function|지수함수]]로 $y = \exp(u)$를 얻으므로, 두 문제의 허용함수는 값을 보존하며 하나씩 짝을 이룬다.

$u_0 = \ln y_0$이라 하자. $y_0' = -\dfrac{x - m}{y_0}$이므로 $1 + (y_0')^2 = \dfrac{r^2}{y_0^2}$이고 $u_0' = -\dfrac{x - m}{y_0^2}$이다. 따라서 $M(x, u_0, u_0') = \dfrac{r}{y_0^2}$이고
$$
\begin{aligned}
M_v(x, u_0, u_0') &= -\frac{x - m}{r}, \\
M_u(x, u_0, u_0') &= -\frac{1}{y_0^2} \cdot \frac{y_0^2}{r} = -\frac{1}{r}
\end{aligned}
$$
이다. 앞의 것의 도함수가 뒤의 것이므로 E–L (5)에 의해 $u_0$은 $M$의 극값곡선이다. 볼록 (3)에 의해 $u_0$은 $M$의 문제의 엄격한 최소이고, 짝을 되돌리면 $y_0$은 $L$의 문제의 엄격한 최소이다. $y_0$은 연속미분가능한 약한 극소이므로 E–L (1)에 의해 $L$의 극값곡선이다.

**(4).** (i). $L_y = 0$이고 $L_p = n(x)\,w'(p)$이므로 첫 문장은 적분 꼴의 정의이다. $a$를 포함해 꺾인 점이 아닌 $x$에서 $|\sigma| = n(x)\,|w'(y'(x))| < n(x)$이다. $x$가 꺾인 점이면 E–L (3)에 의해 양쪽의 한쪽 값에서 $n(x)\,w'(y'(x\pm)) = \sigma$이므로 역시 $|\sigma| < n(x)$이고, 두 한쪽 값은 모두 $w'(q) = \sigma/n(x)$의 하나뿐인 해이다. 따라서 $y'(x-) = y'(x+)$이고 조각 (5)의 (ii)에 의해 $x$는 꺾인 점이 아니다. 곧 꺾인 점이 없다. $\tau = \sigma/n(x)$를 $q = \tau/\sqrt{1 - \tau^2}$에 넣으면 $y'$의 식이 나온다.

(ii). $x$를 고정하면 $n(x)\,w(q)$는 순볼록이다. 볼록 (4)의 (i)과 (3)에 의해 첫 문장이 성립한다. 약한 극소는 E–L (1)에 의해 적분 꼴을 만족하므로 둘째 문장이 성립한다.

(iii). (i)을 만족하는 허용함수 $y$가 있다고 하자. $n(0) = 1$이므로 $|\sigma| < 1$이다. $x \in [0, 1]$에서 $1 \le 1 + x$이므로
$$
\begin{aligned}
|B - A| &\le \int_0^1 \frac{|\sigma|\,dx}{\sqrt{(1 + x)^2 - \sigma^2}} \\
&\le |\sigma| \int_0^1 \frac{(1 + x)\,dx}{\sqrt{(1 + x)^2 - \sigma^2}} \\
&= |\sigma|\bigl(\sqrt{4 - \sigma^2} - \sqrt{1 - \sigma^2}\bigr) \\
&= \frac{3|\sigma|}{\sqrt{4 - \sigma^2} + \sqrt{1 - \sigma^2}}
\end{aligned}
$$
이다. $|\sigma| < 1$이므로 분모는 $\sqrt{3}$보다 크고 분자는 $3$보다 작다. 따라서 $|B - A| < \sqrt{3}$이다. $|B - A| \ge \sqrt{3}$이면 그런 $y$가 없고, (ii)에 의해 약한 극소도 없다.

**(5).** $L_y = 2y$, $L_p = 0$이므로 적분 꼴은 꺾인 점이 아닌 모든 $x$에서 $0 = c + 2\int_a^x y$라는 것이다. $x = a$에서 $c = 0$이고, 양변이 $x$의 연속함수이므로 모든 $x$에서 $\int_a^x y = 0$이다. $y$는 연속이므로 조각 (7)에 의해 미분하면 $y = 0$이다. 거꾸로 상수함수 $0$은 적분 꼴을 만족한다. $A$나 $B$가 $0$이 아니면 $0$은 허용함수가 아니므로 E–L (1)에 의해 약한 극소가 없다.

$L \ge 0$이므로 $0$은 값의 하계이다. $0 < \varepsilon < \tfrac{b - a}{2}$에 대하여 $[a, a + \varepsilon]$에서 $A$에서 $0$으로, $[b - \varepsilon, b]$에서 $0$에서 $B$로 가는 일차함수이고 그 사이에서 $0$인 함수는 허용함수이다. 그 값은 $\tfrac{\varepsilon}{3}(A^2 + B^2)$이고 $\varepsilon$은 얼마든지 작게 잡을 수 있으므로([[archimedean-property|아르키메데스 성질]]의 (3)) 하한은 $0$이다. 값이 $0$인 허용함수는 전역 최소이고 따라서 약한 극소이므로 없다.

**(6).** $L_y = 1$, $L_p = x$이므로 $L_p(x, y, y') = x$의 도함수는 $1 = L_y$이고, E–L (5)에 의해 연속미분가능한 모든 함수가 극값곡선이다. $g(x, u) = xu$로 두면 $L(x, u, q) = \partial_1 g(x, u) + \partial_2 g(x, u)\,q$이므로 [[variational-functional|변분 문제와 범함수]]의 (5)의 (i)에 의해 $\mathfrak{J}_L(y) = bB - aA$이다.
:::

## 예시와 반례

:::example[(3)에서 높이가 같은 두 점]
$a = -1$, $b = 1$, $A = B = 1$이면 $m = 0$, $r = \sqrt{2}$이고 $y_0(x) = \sqrt{2 - x^2}$입니다. 값은
$$
\begin{aligned}
\int_{-1}^1 \frac{\sqrt{2}}{2 - x^2}\,dx &= \ln\frac{\sqrt{2} + 1}{\sqrt{2} - 1} \\
&= 1.7627\cdots
\end{aligned}
$$
입니다. 두 점을 잇는 선분 $y = 1$의 값은 $2$로 더 큽니다. 축에서 멀어지는 쪽으로 돌아가는 것이 이득입니다.
:::

:::example[(4)에서 두 매질 사이의 매끄러운 변화]
$n$이 구간의 왼쪽 부분에서 $1$, 오른쪽 부분에서 $\tfrac{3}{2}$이고 그 사이에서 연속미분가능하게 커진다고 합시다. $\sigma = \tfrac{1}{2}$인 해는 왼쪽에서 $\sin\alpha = \tfrac{1}{2}$, 오른쪽에서 $\sin\alpha = \tfrac{1}{3}$입니다. 두 부분에서 그래프는 선분이고, 사이의 모양이 어떻든 두 각의 사인의 비는 $\tfrac{3}{2}$입니다.
:::

:::counterexample[(3)의 라그랑지언은 볼록하지 않다]
$L = \dfrac{\sqrt{1 + p^2}}{y}$에서 $L_{yy}L_{pp} - L_{yp}^2 = \dfrac{p^2(2 - p^2)}{y^4(1 + p^2)^2}$입니다. $|p| > \sqrt{2}$이면 음수이므로 볼록 라그랑지언의 정리를 $L$에 바로 쓸 수 없습니다. 미지함수를 $\ln y$로 바꾸는 일이 필요했던 까닭입니다. 볼록한지는 문제를 어떤 변수로 적는지에 달려 있습니다.
:::

:::counterexample[(4)에서 최소가 없는 경우의 모양]
$n(x) = 1 + x$, $[0, 1]$, $A = 0$, $B = 2$이면 $2 \ge \sqrt{3}$이므로 최소가 없습니다. 왼쪽 끝에서 $n$이 가장 작으므로, 높이는 되도록 $x = 0$ 가까이에서 다 오르는 것이 쌉니다. 거의 수직으로 오르는 그래프로 값을 줄여 갈 수 있지만 수직선은 그래프가 아닙니다.
:::

## 확인 질문

:::check[(2)에서 $\kappa = 0$이면 무엇이 되는가?]
$L = \tfrac{1}{2}p^2$이고 $y_0$은 선분입니다. (1)과 (2)의 라그랑지언은 다르지만 $y$에 무관하고 $p$에 대해 순볼록이라는 점이 같아서 답도 같습니다.
:::

:::check[(4)의 (iii)에서 $|B - A| < \sqrt{3}$이면 최소가 있다고 할 수 있는가?]
그렇게 말하지 않습니다. $\sqrt{3}$은 계산을 쉽게 하려고 넉넉히 잡은 수입니다. $|\sigma| < 1$일 때 $\int_0^1 y'$의 절댓값은 $\ln(2 + \sqrt{3}) = 1.3169\cdots$보다 작으므로, 예를 들어 $|B - A| = 1.5$일 때도 (i)을 만족하는 허용함수가 없습니다.
:::
