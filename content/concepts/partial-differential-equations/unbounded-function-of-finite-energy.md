---
title: 유계가 아닌 유한 에너지 함수
title_en: An Unbounded Function of Finite Energy
aliases: [로그의 로그가 주는 원소, 어떤 열린집합에서도 함수가 주지 않는 𝐇¹ 의 원소, unbounded Sobolev function, log log example]
kind: proposition
field: partial-differential-equations
msc: ["46E35", "26B30"]
level: undergrad
summary: "평면의 작은 원판에서 로그의 로그는 경계에서 0 인 𝐇¹ 의 원소를 주고 에너지가 2π 이지만, 원판의 중심 둘레에서 유계가 아니다. 이것을 유리점마다 옮겨 더하면 어떤 열린집합에서도 리만 적분의 뜻으로 제곱적분가능한 함수가 주지 않는 𝐇¹ 의 원소가 나온다."
requires: [open-set-in-metric-space, integral-on-an-open-set, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, change-of-variables-in-l2, lipschitz-functions-of-l2-elements, sobolev-space-h1, sobolev-space-h1-zero, weak-derivative, weak-derivatives-of-classical-functions, product-and-change-of-variables-in-h1, zero-extension-and-zero-on-a-ball, vanishing-boundary-values-criterion, sobolev-functions-on-an-interval, natural-logarithm, integral-in-spherical-coordinates, smooth-bump-functions, rationals-are-countable, pairing-of-natural-numbers, rationals-are-dense, absolutely-convergent-series-in-a-normed-space]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1절, p = n 인 경우의 예 (p.6)"
    checked: original
    note: "출처는 단위공에서 log log(1 + 1/|x|) 가 W^{1,n} 에 들면서 유계가 아니라는 것을 한 문장으로 적는다. 이 항목은 n = 2 에서 반지름이 1/e 인 원판의 log(log(1/|x|)) 로 바꾸어 경계값이 0 이 되게 하고 에너지를 셈한다. (2)와 (3)은 출처의 그 문장에 없는 내용이고 증명은 직접 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{R}^2$의 [[open-set-in-metric-space|열린집합]] $V$에 대하여 $\mathcal{R}^2(V)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\mathbf{L}^2(V)$와 $J_V$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(V)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(V)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]]이고 $e = \exp(1)$이다.

$B = B(0, 1/e) \subseteq \mathbb{R}^2$이고, $x \in B - \{0\}$에서
$$
\ell(x) = \ln\bigl(\ln(1/\lVert x \rVert)\bigr)
$$
로 둔다. $0 < \lVert x \rVert < 1/e$이면 $\ln(1/\lVert x \rVert) > 1$이므로 $\ell$은 값이 양수인 매끄러운 함수이다. $\{0\}$은 $B$에서 [[integral-on-an-open-set|뺄 수 있는 집합]]이고, $\ell$이 주는 원소를 $J_B\ell$로 쓴다.

1. (유한한 에너지) $\ell \in \mathcal{R}^2(B - \{0\})$이고 $J_B\ell \in \mathbf{H}^1_0(B)$이며, $\mathsf{D}_j(J_B\ell) = J_B(\partial_j\ell)$이고
   $$
   \lVert \mathsf{D}_1(J_B\ell) \rVert^2 + \lVert \mathsf{D}_2(J_B\ell) \rVert^2 = 2\pi
   $$
   이다.
2. (중심의 둘레에서는 유계인 함수가 주지 않는다) $V \subseteq B$가 $0$을 원소로 갖는 열린집합이면, $\operatorname{res}_V(J_B\ell) = J_Vf$인 $f \in \mathcal{R}^2(V)$는 없다. 특히 그런 연속함수 $f : V \to \mathbb{R}$도 없다.
3. (어디에서도 함수가 주지 않는 원소) 다음을 만족하는 $u \in \mathbf{H}^1(\mathbb{R}^2)$가 있다. $\mathbb{R}^2$의 공집합이 아닌 모든 열린집합 $V$에 대하여, $\operatorname{res}_Vu = J_Vf$인 $f \in \mathcal{R}^2(V)$는 없다.
:::

:::english
For an open set $V \subseteq \mathbb{R}^2$ let $\mathcal{R}^2(V)$ be the square-integrable functions on $V$ (integrable on every box contained in $V$), $J_V$ the map sending a function to the element of $\mathbf{L}^2(V)$ it gives, and $\operatorname{res}_V$ the restriction.

Let $B = B(0, 1/e) \subseteq \mathbb{R}^2$ and, for $x \in B - \{0\}$,
$$
\ell(x) = \ln\bigl(\ln(1/\lVert x \rVert)\bigr).
$$
Since $\ln(1/\lVert x \rVert) > 1$ for $0 < \lVert x \rVert < 1/e$, the function $\ell$ is smooth with positive values. The set $\{0\}$ is negligible in $B$, and $J_B\ell$ denotes the element given by $\ell$.

1. (Finite energy) $\ell \in \mathcal{R}^2(B - \{0\})$, $J_B\ell \in \mathbf{H}^1_0(B)$, $\mathsf{D}_j(J_B\ell) = J_B(\partial_j\ell)$, and
   $$
   \lVert \mathsf{D}_1(J_B\ell) \rVert^2 + \lVert \mathsf{D}_2(J_B\ell) \rVert^2 = 2\pi.
   $$
2. (Not given by a bounded function near the centre) If $V \subseteq B$ is an open set containing $0$, there is no $f \in \mathcal{R}^2(V)$ with $\operatorname{res}_V(J_B\ell) = J_Vf$. In particular there is no such continuous function $f : V \to \mathbb{R}$.
3. (An element given by a function nowhere) There is $u \in \mathbf{H}^1(\mathbb{R}^2)$ such that for every nonempty open $V \subseteq \mathbb{R}^2$ there is no $f \in \mathcal{R}^2(V)$ with $\operatorname{res}_Vu = J_Vf$.
:::

## 직관

줄에서는 에너지가 유한하면 높이도 유한합니다. 짧은 거리에서 높이 오르려면 기울기가 커야 하고, 기울기의 제곱을 적분한 값이 그만큼 커집니다. 평면의 막은 다릅니다. 한 점에 다가갈수록 그 점을 둘러싼 원의 둘레가 짧아져서, 가파른 부분이 차지하는 넓이가 아주 작습니다. 그래서 충분히 천천히 오르면 끝없이 올라가면서도 에너지가 유한할 수 있습니다.

로그는 거의 맞지만 조금 빠릅니다. $\ln(1/\rho)$의 기울기는 $1/\rho$이고, 넓이를 셈하면 $\int d\rho/\rho$가 나와 아슬아슬하게 발산합니다. 로그를 한 번 더 씌우면 기울기가 $\ln(1/\rho)$만큼 더 작아지고 적분이 수렴합니다.

(2)는 이 원소를 유계인 함수로 고쳐 쓸 길이 없다는 말입니다. $\mathbf{L}^2$의 원소는 한 점에서의 값을 기억하지 않으므로 $0$에서의 값을 어떻게 정해도 좋지만, $0$의 둘레에서 높이 솟은 것은 지울 수 없습니다. (3)은 이런 뾰족한 산을 유리점마다 세운 것입니다. 산의 크기를 $\frac12, \frac14, \frac18, \dots$로 줄이면 에너지의 합이 유한하고, 그래도 산은 저마다 끝없이 높습니다. 여기서 제곱적분가능하다는 것은 리만 적분으로 정한 이 강의의 뜻입니다. 르베그 적분을 쓰는 책에서는 이런 원소도 함수로 읽지만, 그 함수는 어느 열린집합에서도 유계가 아닙니다.

## 증명

:::idea
(1)은 반지름 방향의 적분이다. $\rho$에서의 값이 $1/\ln(1/\rho)$인 함수의 도함수가 $1/(\rho\ln(1/\rho)^2)$이라는 것을 쓴다. 중심의 둘레와 경계의 둘레를 잘라내기로 나누어 경계에서 $0$임을 보인다. (2)와 (3)은 $\mathcal{R}^2(V)$의 함수가 $V$에 포함되는 콤팩트 집합에서 유계라는 것과 어긋난다.
:::

:::hint
(3)에서 음이 아닌 원소들을 더하면 합은 그 하나하나보다 작지 않다. 그래서 산 하나만 보고 다른 산은 버려도 된다.
:::

:::proof
$x \ne 0$에서 $\rho = \lVert x \rVert$로 쓴다.

**1의 증명.** $t > 0$에서 $\ln t \le t$이므로 $0 < \rho < 1/e$일 때
$$
\begin{aligned}
0 < \ell(x) &\le \ln(1/\rho) \\
&= 2\ln(\rho^{-1/2}) \le 2\rho^{-1/2}
\end{aligned}
$$
이다. 또 $\partial_j\ell(x) = -x_j/(\rho^2\ln(1/\rho))$이므로
$$
\begin{aligned}
&(\partial_1\ell(x))^2 + (\partial_2\ell(x))^2 \\
&\quad = \frac{1}{\rho^2(\ln(1/\rho))^2}
\end{aligned}
$$
이다. $0 < r_1 < r_2 < 1/e$이면 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해 고리 $K = \{r_1 \le \lVert x \rVert \le r_2\}$에서
$$
\begin{aligned}
&\int_K\bigl((\partial_1\ell)^2 + (\partial_2\ell)^2\bigr) \\
&\quad = 2\pi\int_{r_1}^{r_2}\frac{d\rho}{\rho(\ln(1/\rho))^2} \\
&\quad = 2\pi\Bigl(\frac{1}{\ln(1/r_2)} - \frac{1}{\ln(1/r_1)}\Bigr)
\end{aligned}
$$
이고
$$
\int_K\ell^2 \le 2\pi\int_{r_1}^{r_2}4\,d\rho \le \frac{8\pi}{e}
$$
이다. $r_1$이 $0$으로 줄어들고 $r_2$가 $1/e$로 커지는 고리의 열은 $B - \{0\}$의 소진열이므로, 열린집합 위의 적분의 (3)의 (i)에 의해 $\ell$, $\partial_1\ell$, $\partial_2\ell$은 $\mathcal{R}^2(B - \{0\})$의 원소이고
$$
\begin{aligned}
&\int_{B - \{0\}}\bigl((\partial_1\ell)^2 + (\partial_2\ell)^2\bigr) \\
&\quad = 2\pi(1 - 0) = 2\pi
\end{aligned}
$$
이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (3)의 (ii)에 의해 $\mathsf{D}_j(J_B\ell) = J_B(\partial_j\ell)$이다. 따라서 $J_B\ell \in \mathbf{H}^1(B)$이고, 열린집합의 𝐋² 공간의 (3)의 (i)에 의해 에너지는 $2\pi$이다.

경계에서 $0$임을 보이자. $\chi$를 $C(0, 1/(4e))$와 $B(0, 1/(2e))$의 [[smooth-bump-functions|범프 함수]]를 $B$로 제한한 함수라 하자. $\chi \in C_c^\infty(B)$이므로 공간 𝐇¹₀(Ω) 의 (3)의 (ii)에 의해 $\mathsf{M}_\chi(J_B\ell) \in \mathbf{H}^1_0(B)$이다. $\mathsf{M}_\chi$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]이고, 그 항목의 (2)의 (ii)에 의해 나머지 $J_B\ell - \mathsf{M}_\chi(J_B\ell)$은 $(1 - \chi)\ell$이 주는 원소이다. $w : \overline{B} \to \mathbb{R}$를 $B - \{0\}$에서 $(1 - \chi)\ell$, $0$과 $\partial B$에서 $0$인 함수라 하자. $\chi$는 $0$의 둘레에서 $1$이고, $\lVert x \rVert$가 $1/e$로 갈 때 $\ell(x)$는 $\ln 1 = 0$으로 가므로 $w$는 연속이다. $J_Bw$는 $\mathbf{H}^1(B)$의 두 원소의 차이므로 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (1)에 의해 $J_Bw \in \mathbf{H}^1_0(B)$이다. 두 원소를 더하면 $J_B\ell \in \mathbf{H}^1_0(B)$이다.

**2의 증명.** 그런 $f$가 있다고 하자. $C(0, s) \subseteq V$인 $s > 0$을 잡으면, 열린집합 위의 적분의 (2)의 (i)에 의해 $C(0, s)$에서 $|f| \le M$인 실수 $M$이 있다. $s_0$을 $s$와 $\exp(-\exp(M + 1))$ 가운데 작은 수라 하고 $W = B(0, s_0) - \{0\}$으로 두자. $W$의 모든 점에서 $\ln(1/\lVert x \rVert) > \exp(M + 1)$이므로 $\ell(x) > M + 1$이고, $(f(x) - \ell(x))^2 \ge 1$이다.

𝐋² 에서의 제한과 영 연장의 (1)과 (5)에 의해 $\operatorname{res}_W(J_B\ell) = J_W(\ell|_W)$이고, 가정에 의해 이것은 $J_W(f|_W)$와 같다. 그러면 열린집합의 𝐋² 공간의 (2)의 (i)에 의해 $\int_W(f - \ell)^2 = 0$이어야 한다. 그러나 $W$에 포함되는 비퇴화 닫힌 상자 $R$ 하나만으로도 이 적분은 $\operatorname{vol}(R) > 0$ 이상이다. 모순이다.

**3의 증명.** *산을 옮기기.* $v = \operatorname{ext}_{\mathbb{R}^2}(J_B\ell)$이라 하자. [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)에 의해 $v \in \mathbf{H}^1(\mathbb{R}^2)$이다. 자연수 $m$에 대하여 [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (6)의 전사를 써서
$$
p_m = \bigl(q(\kappa_1(m)),\, q(\kappa_2(m))\bigr) \in \mathbb{R}^2
$$
로 두자($\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것). 두 좌표가 유리수인 모든 점이 어떤 $p_m$이다. $T_m(x) = x - p_m$으로 두고 $v_m = T_m^*v$라 하자. $T_m^*$는 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 당김이다. [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (4)의 (i)에 의해 $v_m \in \mathbf{H}^1(\mathbb{R}^2)$이고 $\lVert v_m \rVert_{\mathbf{H}^1} = \lVert v \rVert_{\mathbf{H}^1}$이다.

*$v_m$을 주는 함수.* $\partial B \cup \{0\}$은 $\mathbb{R}^2$에서 뺄 수 있는 집합이다. 이 집합 밖에서 정해진 함수 $\ell_0$을 $B - \{0\}$에서 $\ell$, $\overline{B}$ 밖에서 $0$이라 하면, 𝐋² 에서의 제한과 영 연장의 (2)의 (iii)을 $B - \{0\}$에 써서 $v$는 $\ell_0$이 주는 원소이다. 𝐋² 에서의 변수변환의 (2)의 (v)에 의해 $v_m$은 $x$에서의 값이 $\ell_0(x - p_m)$인 함수가 주는 원소이다. $0 \le \ell_0$이므로 [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 (1)의 (iv)에서 $|v_m| = v_m$이고, 그 항목의 (4)의 (iv)에 의해 $v_m \ge 0$이다.

*더하기.* $\lVert 2^{-m}v_m \rVert_{\mathbf{H}^1} = 2^{-m}\lVert v \rVert_{\mathbf{H}^1}$이므로 [[absolutely-convergent-series-in-a-normed-space|노름공간의 절대수렴하는 급수]]의 (3)과 (1)에 의해
$$
u = \sum_{m=1}^{\infty}2^{-m}v_m
$$
이 $\mathbf{H}^1(\mathbb{R}^2)$에서 수렴한다. $\lVert \cdot \rVert \le \lVert \cdot \rVert_{\mathbf{H}^1}$이므로 $\mathbf{L}^2(\mathbb{R}^2)$에서도 수렴한다. $k$가 자연수이고 $l \ge k$이면, $l$번째 항까지의 부분합에서 $2^{-k}v_k$를 뺀 것은 $0$ 이상인 원소들의 합이다. $0$ 이상인 원소의 집합은 더하기에 대하여 닫혀 있고 닫힌집합이므로(같은 항목의 (4)의 (ii)) 모든 $k$에서
$$
u \ge 2^{-k}v_k
$$
이다.

*함수가 주지 않는 것.* $V$가 공집합이 아닌 열린집합이고 $f \in \mathcal{R}^2(V)$가 $\operatorname{res}_Vu = J_Vf$를 만족한다고 하자. [[rationals-are-dense|유리수의 조밀성]]에 의해 $p_k \in V$인 $k$가 있다. (2)에서처럼 $C(p_k, s) \subseteq V$인 $s > 0$과, $C(p_k, s)$에서 $|f| \le M$인 $M$을 잡고, $0 < \lVert x \rVert < s_0$이면 $x \in B$이고 $2^{-k}\ell(x) > M + 1$이도록 $0 < s_0 \le s$를 잡는다. $W = B(p_k, s_0) - \{p_k\}$에서
$$
g(x) = f(x) - 2^{-k}\ell(x - p_k)
$$
로 두면 $g \in \mathcal{R}^2(W)$이고 $W$의 모든 점에서 $g(x) < -1$이다. 부등식 $u \ge 2^{-k}v_k$를 $W$로 제한하면 (4)의 (iv)에 의해 $J_Wg \ge 0$이다. 한편 $0 \le -g$이므로 (4)의 (iii)에 의해 $-J_Wg \ge 0$이다. (4)의 (ii)에 의해 $J_Wg = 0$, 곧 $\int_Wg^2 = 0$이다. $g^2 > 1$이므로 (2)의 증명에서와 같이 모순이다.
:::

## 예시와 반례

:::example[얼마나 느리게 커지는가]
$\lVert x \rVert = 10^{-1}$에서 $\ell(x)$는 약 $0.83$, $10^{-10}$에서 약 $3.14$, $10^{-100}$에서 약 $5.44$입니다. 끝없이 커지지만 그림에서는 거의 보이지 않습니다. 에너지가 유한하려면 이 정도로 느려야 한다는 뜻은 아니지만, 로그 $\ln(1/\lVert x \rVert)$만큼 빨리 커지면 에너지가 이미 유한하지 않습니다.
:::

:::example[윗부분을 자르면 가까운 함수가 된다]
자연수 $m$에 대하여 $\ell$과 $m$ 가운데 작은 값을 갖고 $0$에서 $m$인 함수를 $\ell_m$이라 합니다. $\ell_m$은 $B$에서 유계인 연속함수이고, $\ell$과 다른 곳은 반지름이 $\rho_m = \exp(-\exp(m))$인 작은 원판 안입니다. 그곳에서 $\ell_m$의 기울기는 $0$이므로
$$
\begin{aligned}
&\lVert \mathsf{D}(J_B\ell - J_B\ell_m) \rVert^2 \\
&\quad = 2\pi\int_0^{\rho_m}\frac{d\rho}{\rho(\ln(1/\rho))^2} \\
&\quad = 2\pi\exp(-m)
\end{aligned}
$$
입니다. 그래서 유계인 연속함수가 주는 원소로 $J_B\ell$을 얼마든지 가깝게 어림할 수 있습니다. 가까워지는 함수들의 가장 큰 값은 $m$이고 한없이 커집니다.
:::

:::example[공간에서는 거듭제곱도 된다]
$n = 3$, $\Omega = B(0, 1)$이고 $x \ne 0$에서 $h(x) = \lVert x \rVert^{-1/4} - 1$이라 합니다. 기울기의 크기의 제곱은 $\frac{1}{16}\rho^{-5/2}$이고, [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (3)에 의해 에너지는
$$
4\pi\int_0^1\frac{1}{16}\rho^{-5/2}\rho^2\,d\rho = \frac{\pi}{2}
$$
입니다. 차원이 높을수록 한 점의 둘레가 차지하는 부피가 작아지므로 더 빨리 커져도 됩니다.
:::

:::counterexample[한 변수에서는 없다]
$\Omega = (a, b)$이면 [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2)에 의해 $\mathbf{H}^1(\Omega)$의 모든 원소는 $[a, b]$에서 연속인 함수가 줍니다. 그래서 (2)와 (3)은 차원을 $1$로 바꾸면 성립하지 않습니다.
:::

## 확인 질문

:::check[로그 하나, 곧 ln(1/‖x‖) 는 왜 𝐇¹ 의 원소를 주지 않는가?]
기울기의 크기가 $1/\rho$이므로 $r_1 \le \lVert x \rVert \le r_2$에서 에너지가 $2\pi\ln(r_2/r_1)$이고, $r_1 \to 0$일 때 한없이 커집니다. $0$의 둘레를 뺀 곳에서 약한 도함수는 보통의 도함수여야 하는데 그것이 제곱적분가능하지 않습니다.
:::

:::check[(3)의 u 에서, V 대신 V 에서 뺄 수 있는 집합 N 을 뺀 곳의 함수를 허락하면 함수로 나타낼 수 있는가?]
그래도 없습니다. $V$가 공집합이 아니면 $V - N$도 공집합이 아닌 열린집합입니다. $V$에 포함되는 비퇴화 닫힌 상자의 부피는 양수이고 그 상자와 $N$의 공통부분의 부피는 $0$이기 때문입니다. (3)을 $V - N$에 쓰면 됩니다.
:::
