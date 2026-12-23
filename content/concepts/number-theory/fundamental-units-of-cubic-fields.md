---
title: 실매장이 하나인 삼차체의 기본 가역원
title_en: Fundamental Units of Cubic Fields with One Real Embedding
aliases: [삼차체의 기본 가역원, 순삼차체의 기본 가역원, 1 + ∛2 + ∛4, fundamental unit of a cubic field, units of complex cubic fields]
kind: proposition
field: number-theory
msc: ["11R27", "11R16"]
level: undergrad
summary: "차수가 3 이고 실매장이 하나뿐인 수체에서는 기본 가역원이 하나이다. 실매장의 값 y 가 1 보다 큰 가역원에서 판별식의 절댓값은 4y³ + 28 보다 작고, 이 어림으로 주어진 가역원이 기본 가역원인지 판정한다. ∛2 를 붙인 체에서 1 + ∛2 + ∛4 가, X³ − X − 1 의 근 γ 를 붙인 체에서 γ 자신이 기본 가역원이다."
requires: [number-field, embeddings-of-a-number-field, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, units-of-a-number-field, signature-of-a-number-field, discriminant-of-a-number-field, discriminant-of-a-basis, discriminant-of-a-power-basis, discriminant-and-index, integral-basis-of-cubic-fields, roots-of-unity-in-a-number-field, dirichlet-unit-theorem, complex-field, modulus-of-complex-number, square-root-exists, nth-root]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "8.2.2절 Examples with Various Signatures, pp.94–95"
    checked: original
    note: "출처는 K = Q(∛2) 의 유형이 (1, 1)이라는 것과, 1의 거듭제곱근이 아닌 생성원으로 a − 1 을 Sage 로 계산해 보인다. a − 1 은 (4)의 η 의 역원이다. 기본 가역원이라는 것의 증명은 이 대목에 없고, 이 항목의 (2)–(4)는 이 사이트가 적은 증명이다."
  - ref: chen-napkin
    loc: "Bonus: Let's solve Pell's equation! 장, Dirichlet's unit theorem 절, 예 [Some unit groups] 의 (c) alg-NT/pell.tex:121–125, 그 뒤의 문장 :129–130"
    checked: original
    note: "예의 (c)는 K = Q(∛2) 의 기본 가역원으로 1 + ∛2 + ∛4 를 든다. (4)와 같은 수이다. 출처는 바로 뒤에서 이것이 기본 가역원임을 보이지는 않았다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 원시원, 최소다항식은 [[number-field|수체]]의 것이고, $\operatorname{Nm}_K$와 $\operatorname{Tr}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 가역원군 $\mathcal{O}_K^{\times}$는 [[units-of-a-number-field|수체의 정수환의 가역원]], 실매장과 매장의 유형은 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]], $\operatorname{disc}_K$는 [[discriminant-of-a-basis|수체의 원소의 열의 판별식]], $\Delta_K$는 [[discriminant-of-a-number-field|수체의 판별식]], $\mu(K)$는 [[roots-of-unity-in-a-number-field|수체 안의 1의 거듭제곱근]], 기본 가역원은 [[dirichlet-unit-theorem|디리클레의 가역원 정리]]의 것이다. $\operatorname{Re}$와 $\iota$는 [[complex-field|복소수체]], $\sqrt[3]{a}$는 [[nth-root|n제곱근]]의 것이다.

**설정.** $K$는 차수가 $3$이고 매장의 유형이 $(1, 1)$인 수체이며, $\sigma_1$은 $K$의 하나뿐인 실매장이다. $\alpha \in K$이면 $\sigma_1(\alpha)$는 실수인 복소수이고, 그 실수는 $\operatorname{Re}\sigma_1(\alpha)$이다.

다음이 성립한다.

1. (가역원 전체) $\mu(K) = \{1, -1\}$이고 $\rho = r + s - 1 = 1$이다. $\operatorname{Re}\sigma_1(\eta) > 1$인 $K$의 기본 가역원 $\eta$가 정확히 하나 있고, $K$의 기본 가역원은 정확히 $\eta$, $-\eta$, $\eta^{-1}$, $-\eta^{-1}$의 넷이다. $\operatorname{Re}\sigma_1(u) > 1$인 $u \in \mathcal{O}_K^{\times}$는 정확히 $\eta^k$($k$는 자연수)이고, 이 가역원들의 노름은 $1$이다.
2. (판별식과의 비교) $u \in \mathcal{O}_K^{\times}$이고 $y = \operatorname{Re}\sigma_1(u) > 1$이면
   $$
   |\Delta_K| \le 4y^3 + 24 + 4(y^{-1})^3
   $$
   이다. 따라서 $|\Delta_K| < 4y^3 + 28$이다.
3. (기본 가역원의 판정) $|\Delta_K| > 28$이고 $u \in \mathcal{O}_K^{\times}$이며 $x = \operatorname{Re}\sigma_1(u) > 1$이라 하자.
   $$
   x^3 \le \Bigl(\frac{|\Delta_K| - 28}{4}\Bigr)^2
   $$
   이면 $u$는 (1)의 $\eta$이다.
4. ($\sqrt[3]{2}$를 붙인 체) $\gamma$가 $\gamma^3 = 2$인 복소수이고 $K = \iota(\mathbb{Q})(\gamma)$이면 (1)의 $\eta$는 $1 + \gamma + \gamma^2$이고 $\eta^{-1} = \gamma - 1$이다. 곧
   $$
   \begin{aligned}
   \mathcal{O}_K^{\times} &= \{(\gamma - 1)^k : k \in \mathbb{Z}\} \\
   &\quad \cup \{-(\gamma - 1)^k : k \in \mathbb{Z}\}
   \end{aligned}
   $$
   이다.
5. ($X^3 - X - 1$의 근을 붙인 체) $\gamma$가 $\gamma^3 - \gamma - 1 = 0$인 복소수이고 $K = \iota(\mathbb{Q})(\gamma)$이면 (1)의 $\eta$는 $\gamma$이다.
:::

:::english
Number fields, degrees, primitive elements, minimal polynomials, $\operatorname{Nm}_K$ and $\operatorname{Tr}_K$, the ring of integers $\mathcal{O}_K$, the unit group $\mathcal{O}_K^{\times}$, real embeddings and the signature, $\operatorname{disc}_K$ and the discriminant $\Delta_K$, $\mu(K)$ and fundamental units are as in the corresponding entries. So are $\operatorname{Re}$, $\iota$ and $\sqrt[3]{a}$.

**Setting.** $K$ is a number field of degree $3$ and signature $(1, 1)$, and $\sigma_1$ is its only real embedding. For $\alpha \in K$ the number $\sigma_1(\alpha)$ is a real complex number, and the corresponding real number is $\operatorname{Re}\sigma_1(\alpha)$.

The following hold.

1. (All units) $\mu(K) = \{1, -1\}$ and $\rho = r + s - 1 = 1$. There is exactly one fundamental unit $\eta$ of $K$ with $\operatorname{Re}\sigma_1(\eta) > 1$, and the fundamental units of $K$ are exactly the four numbers $\eta$, $-\eta$, $\eta^{-1}$, $-\eta^{-1}$. The $u \in \mathcal{O}_K^{\times}$ with $\operatorname{Re}\sigma_1(u) > 1$ are exactly the powers $\eta^k$ with $k$ a natural number, and these units have norm $1$.
2. (Comparison with the discriminant) If $u \in \mathcal{O}_K^{\times}$ and $y = \operatorname{Re}\sigma_1(u) > 1$, then $|\Delta_K| \le 4y^3 + 24 + 4(y^{-1})^3$. Hence $|\Delta_K| < 4y^3 + 28$.
3. (A criterion for the fundamental unit) Let $|\Delta_K| > 28$, let $u \in \mathcal{O}_K^{\times}$, and let $x = \operatorname{Re}\sigma_1(u) > 1$. If
   $$
   x^3 \le \Bigl(\frac{|\Delta_K| - 28}{4}\Bigr)^2,
   $$
   then $u$ is the $\eta$ of (1).
4. (The field obtained by adjoining $\sqrt[3]{2}$) If $\gamma$ is a complex number with $\gamma^3 = 2$ and $K = \iota(\mathbb{Q})(\gamma)$, then the $\eta$ of (1) is $1 + \gamma + \gamma^2$, and $\eta^{-1} = \gamma - 1$. That is, $\mathcal{O}_K^{\times} = \{(\gamma - 1)^k : k \in \mathbb{Z}\} \cup \{-(\gamma - 1)^k : k \in \mathbb{Z}\}$.
5. (The field obtained by adjoining a root of $X^3 - X - 1$) If $\gamma$ is a complex number with $\gamma^3 - \gamma - 1 = 0$ and $K = \iota(\mathbb{Q})(\gamma)$, then the $\eta$ of (1) is $\gamma$.
:::

## 직관

실매장이 하나인 삼차체는 실이차체와 닮았습니다. 두 경우 모두 $\rho = 1$이고 $1$의 거듭제곱근은 $1$과 $-1$뿐이어서, 가역원은 모두 가역원 하나의 거듭제곱에 부호를 붙인 것입니다. 실매장으로 보낸 값이 $1$보다 큰 가역원 가운데 가장 작은 것이 $\eta$입니다.

그러면 손에 든 가역원이 $\eta$인지 어떻게 알까요? $\eta$가 아니라면 그것은 더 작은 가역원의 제곱이거나 세제곱이거나 더 높은 거듭제곱입니다. 그러니 가역원이 얼마나 작을 수 있는지를 알면 됩니다. (2)가 그 아래 어림입니다. 가역원 $u$의 거듭제곱 $1, u, u^2$은 $K$의 기저이고 그 판별식은 $\Delta_K$에 제곱수를 곱한 것이므로 절댓값이 $|\Delta_K|$ 이상입니다. 한편 $u$의 매장의 값이 작으면 값들의 차도 작아서 판별식이 클 수 없습니다. 그래서 판별식의 절댓값이 크면 실매장의 값이 $1$보다 큰 가역원은 모두 그만큼 큽니다.

(3)은 이 어림을 거꾸로 읽은 것입니다. 실매장의 값이 $1$보다 크고 $\eta^2$의 값보다 작은 가역원은 $\eta$뿐입니다. 판별식의 절댓값이 $28$ 이하이면 어림이 아무것도 말해 주지 않으므로, 판별식이 $-23$인 (5)의 수체에서는 $\eta$의 최소다항식의 정수 계수를 직접 살펴봅니다.

## 증명

:::idea
(2)에서 $u$의 실매장이 아닌 매장의 값을 극형식처럼 $y^{-1/2}(c + si)$로 쓰면 판별식이 $y$와 $c$의 식이 되고, 완전제곱식으로 $c$를 없앤다. (3)은 $u = \eta^k$($k \ge 2$)이면 (2)와 어긋난다는 것이다.
:::

:::hint
노름이 $1$이므로 $|\tau(u)|^2 = y^{-1}$이다. $1, u, u^2$의 판별식을 세 매장의 값의 차로 써 보라.
:::

:::hint
$c$가 $-1$과 $1$ 사이일 때 $(1 - c^2)(\xi - c)^2$이 얼마보다 클 수 없는지 찾는다. $w = c(\xi - c)$로 두고 정리해 보라.
:::

:::hint
(5)에서 $\eta$의 최소다항식 $g$는 모닉이고 정수 계수이다. $g(1)$과 $g(6/5)$의 부호를 본다.
:::

:::proof
실매장이 아닌 매장 하나를 $\tau$라 하자. $\operatorname{Emb}(K) = \{\sigma_1, \tau, \overline{\tau}\}$이다. $\sigma_1$은 환 준동형이고 단사이므로 $h(\alpha) = \operatorname{Re}\sigma_1(\alpha)$로 정한 $h : K \to \mathbb{R}$도 합과 곱을 보존하고 $h(1) = 1$이며 단사이다. [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 (1)과 [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 모든 $\alpha \in K$에서
$$
\operatorname{Nm}_K(\alpha) = h(\alpha)\,|\tau(\alpha)|^2
$$
이다. 이 식을 (N)이라 하자.

**(1)** $r = s = 1$이므로 $\rho = 1$이고, 수체 안의 1의 거듭제곱근의 (5)에 의해 $\mu(K) = \{1, -1\}$이다. 디리클레의 가역원 정리의 (3)에 의해 기본 가역원 $\eta_0$이 있다. $|h(\eta_0)| = 1$이면 $h$가 단사이므로 $\eta_0$은 $1$이거나 $-1$인데, 이것은 디리클레의 가역원 정리의 (4)와 어긋난다. $h(\eta_0) \ne 0$이므로 $|h(\eta_0)|$과 $|h(\eta_0^{-1})| = |h(\eta_0)|^{-1}$ 가운데 하나는 $1$보다 크다. 따라서 $\eta_0$, $-\eta_0$, $\eta_0^{-1}$, $-\eta_0^{-1}$ 가운데 $h$의 값이 $1$보다 큰 것이 정확히 하나 있다. 그것을 $\eta$라 하면 디리클레의 가역원 정리의 (6)에 의해 $\eta$는 기본 가역원이다.

$\eta'$이 기본 가역원이면 $\eta' = \zeta\eta^a$, $\eta = \zeta'\eta'^b$인 $\zeta, \zeta' \in \{1, -1\}$과 정수 $a$, $b$가 있다. $\eta = \zeta'\zeta^b\eta^{ab}$이고 표현이 한 가지이므로 $ab = 1$이다. 따라서 $\eta'$은 $\eta$, $-\eta$, $\eta^{-1}$, $-\eta^{-1}$ 가운데 하나이다. 이 넷은 같은 정리의 (6)에 의해 모두 기본 가역원이고, $h$의 값이 $1$보다 큰 것은 $\eta$뿐이다.

모든 가역원은 $\zeta\eta^k$($\zeta \in \{1, -1\}$, $k \in \mathbb{Z}$)이고 $h(\zeta\eta^k) = h(\zeta)\,h(\eta)^k$이다. $h(\eta) > 1$이므로 이 값이 $1$보다 큰 것은 정확히 $\zeta = 1$이고 $k \ge 1$일 때이다. $u$가 $h(u) > 1$인 가역원이면 (N)에 의해 노름은 양수이고, 가역원의 노름은 $1$이거나 $-1$이므로 $1$이다.

**(2)** (1)에 의해 $\operatorname{Nm}_K(u) = 1$이고, (N)에서 $|\tau(u)|^2 = y^{-1}$이다.

먼저 $u$가 원시원임을 보인다. $u \in \iota(\mathbb{Q})$이면 [[units-of-a-number-field|수체의 정수환의 가역원]]의 (2)의 (ii)와 (4)에 의해 $u$는 $1$이거나 $-1$인데 $y > 1$과 어긋난다. $u$의 차수는 $3$의 약수이고(수체의 (1)) $1$이 아니므로 $3$이다. [[embeddings-of-a-number-field|수체의 매장]]의 (5)의 (i)에 의해 세 매장의 값은 서로 다르고, 같은 항목의 (5)의 (iii)에 의해 $u$는 원시원이다. 수체의 (4)의 (i)에 의해 $1, u, u^2$은 $K$의 기저이고 모두 $\mathcal{O}_K$에 속한다. $D = \operatorname{disc}_K(1, u, u^2)$이라 하면 [[discriminant-and-index|판별식과 지표]]의 (2)의 (i)에 의해 $D = m^2\Delta_K$인 자연수 $m$이 있으므로 $|\Delta_K| \le |D|$이다.

이제 $|D|$를 계산한다. $v = \sqrt{y}$([[square-root-exists|제곱근의 존재]])로 두면 $v > 1$이고 $|\tau(u)| = v^{-1}$이다. $\tau(u) = v^{-1}(c + si)$인 실수 $c$, $s$를 잡으면 $c^2 + s^2 = 1$이다. [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (2)에 의해
$$
\begin{aligned}
|D| &= |y - \tau(u)|^2\,|y - \overline{\tau(u)}|^2 \\
&\quad \cdot |\tau(u) - \overline{\tau(u)}|^2 \\
&= |y - \tau(u)|^4 \cdot 4v^{-2}s^2
\end{aligned}
$$
이다. $y = v^2$이므로
$$
\begin{aligned}
|y - \tau(u)|^2 &= (v^2 - v^{-1}c)^2 + v^{-2}s^2 \\
&= v^4 - 2vc + v^{-2} \\
&= 2v(\xi - c)
\end{aligned}
$$
이다. 여기서 $\xi = \frac{1}{2}\bigl(v^3 + (v^{-1})^3\bigr)$이다. 따라서
$$
\begin{aligned}
|D| &= 4v^2(\xi - c)^2 \cdot 4v^{-2}s^2 \\
&= 16(1 - c^2)(\xi - c)^2
\end{aligned}
$$
이다. $w = c(\xi - c)$로 두면 $c\xi = w + c^2$이므로
$$
\begin{aligned}
&(1 - c^2)(\xi - c)^2 \\
&\quad = \xi^2 - 2c\xi + c^2 - w^2 \\
&\quad = \xi^2 - 2w - c^2 - w^2 \\
&\quad = \xi^2 + 1 - (w + 1)^2 - c^2 \\
&\quad \le \xi^2 + 1
\end{aligned}
$$
이다. $v^6 = y^3$이므로 $16\xi^2 = 4y^3 + 8 + 4(y^{-1})^3$이고
$$
\begin{aligned}
|\Delta_K| &\le |D| \le 16\xi^2 + 16 \\
&= 4y^3 + 24 + 4(y^{-1})^3
\end{aligned}
$$
이다. $y > 1$이면 $(y^{-1})^3 < 1$이므로 오른쪽은 $4y^3 + 28$보다 작다.

**(3)** (1)에 의해 $u = \eta^k$인 자연수 $k$가 있다. $y = h(\eta)$로 두면 $y > 1$이고 $x = y^k$이다. $C = \frac{1}{4}(|\Delta_K| - 28)$로 두면 $C > 0$이고, (2)를 $\eta$에 써서 $C < y^3$을 얻는다. $k \ge 2$라 하면
$$
\begin{aligned}
x^3 &= y^{3k} \ge y^6 \\
&= (y^3)^2 > C^2
\end{aligned}
$$
이 되어 가정과 어긋난다. 따라서 $k = 1$이고 $u = \eta$이다.

**(4)** [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (3)에 의해 $K$의 유형은 $(1, 1)$이고 $\Delta_K = -108$이다. $h(\gamma)$는 세제곱이 $2$인 실수이므로 $h(\gamma) = \sqrt[3]{2}$이다($h(\gamma)$가 음수이면 세제곱도 음수이다. [[nth-root|n제곱근]]의 (1)). $\gamma \in \mathcal{O}_K$이고
$$
\begin{aligned}
(\gamma - 1)(1 + \gamma + \gamma^2) &= \gamma^3 - 1 \\
&= 1
\end{aligned}
$$
이므로 $u = 1 + \gamma + \gamma^2$은 가역원이고 $u^{-1} = \gamma - 1$이다. $(3/2)^3 = 27/8 > 2$이므로 $1 < \sqrt[3]{2} < 3/2$이고
$$
\begin{aligned}
1 &< h(u) < 1 + \tfrac{3}{2} + \tfrac{9}{4} \\
&= \tfrac{19}{4} < 5
\end{aligned}
$$
이다. 따라서 $h(u)^3 < 125$이다. $\frac{1}{4}(108 - 28) = 20$이고 $125 \le 20^2$이므로 (3)에 의해 $u = \eta$이다. 마지막 등식은 (1)과 $\eta^k = (\gamma - 1)^{-k}$에서 나온다.

**(5)** 삼차체의 정수 기저의 (2)에 의해 $K$의 유형은 $(1, 1)$이다. $\gamma \in \mathcal{O}_K$이고 $\gamma(\gamma^2 - 1) = 1$이므로 $\gamma$는 가역원이다. $a = h(\gamma)$로 두면 $a(a^2 - 1) = 1$이다.

$1 < a < 4/3$임을 보이자. $a \ge 4/3$이면 $a(a^2 - 1) \ge \frac{4}{3} \cdot \frac{7}{9} = \frac{28}{27} > 1$이 되어 모순이다. $0 \le a \le 1$이거나 $a \le -1$이면 $a(a^2 - 1) \le 0$이고, $-1 < a < 0$이면 $a(a^2 - 1) = |a|(1 - a^2) < 1$이므로 역시 모순이다.

(1)에 의해 $\gamma = \eta^k$인 자연수 $k$가 있다. $k \ge 2$라 가정하고 $y = h(\eta)$로 두자. $y > 1$이고 $y^2 \le y^k = a < \frac{4}{3} < \frac{36}{25}$이므로 $1 < y < \frac{6}{5}$이다. (1)에 의해 $\operatorname{Nm}_K(\eta) = 1$이고, $T = \operatorname{Tr}_K(\eta)$라 하면 수체의 노름과 대각합의 (5)와 (6)의 (ii)에 의해
$$
\begin{aligned}
&(X - \sigma_1(\eta))(X - \tau(\eta))(X - \overline{\tau(\eta)}) \\
&\quad = g^{\iota}, \\
&g = X^3 - TX^2 + UX - 1
\end{aligned}
$$
인 정수 $U$가 있다. $T$도 정수이다. (2)의 증명에서 보았듯이 $\eta$의 세 매장의 값은 서로 다르므로 $\tau(\eta) \ne \overline{\tau(\eta)}$이고, 모든 실수 $x$에서 $|x - \tau(\eta)| > 0$이며
$$
g(x) = (x - y)\,|x - \tau(\eta)|^2
$$
이다. 따라서 $g(1) < 0 < g(6/5)$이다.

$g(1) = U - T$는 음의 정수이므로 $U \le T - 1$이다. $125\,g(6/5) = 91 - 180T + 150U > 0$이므로
$$
\begin{aligned}
0 &< 91 - 180T + 150(T - 1) \\
&= -59 - 30T
\end{aligned}
$$
이고 $T < -\frac{59}{30} < -1$이다. 한편 (N)에 의해 $|\tau(\eta)|^2 = y^{-1} < 1$이므로 $\operatorname{Re}\tau(\eta) \ge -|\tau(\eta)| > -1$이고
$$
\begin{aligned}
T &= y + 2\operatorname{Re}\tau(\eta) \\
&> 1 - 2 = -1
\end{aligned}
$$
이다. 이것은 모순이다. 따라서 $k = 1$이고 $\gamma = \eta$이다.
:::

## 예시와 반례

:::example[(2)의 어림을 수로 보기]
(4)의 $\eta$에서 $y = 1 + \sqrt[3]{2} + \sqrt[3]{4} \approx 3.847$이고 $y^3 \approx 56.95$입니다. (2)의 오른쪽은 약 $251.9$이고 $|\Delta_K| = 108$보다 큽니다. 거꾸로 $|\Delta_K| = 108$에서 $y^3 > 20$을 얻으므로 $\eta$의 실매장의 값은 $2.71$보다 큽니다. 제곱하면 $7.3$보다 크므로, 값이 $4.75$보다 작은 $1 + \gamma + \gamma^2$은 $\eta$의 제곱이나 더 높은 거듭제곱일 수 없습니다.
:::

:::example[∛3 을 붙인 체]
$\gamma^3 = 3$이고 $K = \iota(\mathbb{Q})(\gamma)$라 합시다. $X^3 - 3$은 소수 $3$에서 [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (1)의 조건을 만족하므로 $3$은 $\iota(\mathbb{Z})[\gamma]$의 지표를 나누지 않습니다. $1, \gamma, \gamma^2$의 판별식은 $-27 \cdot 3^2 = -243 = -3^5$이어서 지표를 나눌 수 있는 소수는 $3$뿐입니다. 따라서 지표는 $1$이고 $\Delta_K = -243$입니다. $\gamma^2 - 2$는 $(\gamma^2 - 2)(4 + 3\gamma + 2\gamma^2) = 1$에서 가역원이고, 역원 $u = 4 + 3\gamma + 2\gamma^2$의 실매장의 값은 $12.49$보다 작습니다. $12.49^3 < 1949$이고 $\bigl(\frac{243 - 28}{4}\bigr)^2 = 53.75^2 > 2889$이므로 (3)에 의해 $u$가 $\eta$입니다.
:::

:::counterexample[기본 가역원이 아닌 가역원에서 (3)의 부등식]
(4)의 수체에서 $u = \eta^2 = 5 + 4\gamma + 3\gamma^2$의 실매장의 값은 약 $14.80$이고 세제곱은 약 $3243$입니다. (3)의 오른쪽은 $400$이므로 조건이 성립하지 않습니다. 조건이 성립하지 않는다는 것만으로 기본 가역원이 아니라고 결론지을 수는 없습니다. (5)의 $\gamma$는 기본 가역원이지만 $|\Delta_K| = 23$이어서 (3)을 쓸 수조차 없습니다.
:::

:::counterexample[실매장이 셋인 삼차체]
$\gamma$가 $X^3 - 3X + 1$의 근이면 $K = \iota(\mathbb{Q})(\gamma)$의 유형은 $(3, 0)$이고 $\rho = 2$입니다. 이때는 가역원 하나의 거듭제곱에 부호를 붙인 것으로 가역원 전체를 얻을 수 없으므로 (1)과 같은 진술은 성립하지 않습니다.
:::

## 확인 질문

:::check[판별식의 절댓값이 얼마보다 커야 (3)을 쓸 수 있을까요?]
$x > 1$이므로 (3)의 부등식이 성립하려면 오른쪽이 $1$보다 커야 합니다. $\frac{|\Delta_K| - 28}{4} > 1$, 곧 $|\Delta_K| > 32$입니다. $|\Delta_K|$가 $28$보다 크고 $32$ 이하이면 (3)의 진술은 참이지만 조건을 만족하는 가역원이 없습니다.
:::

:::check[(2)의 등호는 언제 성립할까요?]
성립하지 않습니다. 증명에서 등호가 되려면 $(w + 1)^2 + c^2 = 0$, 곧 $c = 0$이고 $w = -1$이어야 하는데 $c = 0$이면 $w = c(\xi - c) = 0$입니다. 그래서 (2)의 $\le$는 사실 $<$입니다. 어림을 쓰는 데에는 차이가 없습니다.
:::

:::check[노름이 −1 인 가역원은 없을까요?]
있습니다. 차수가 홀수이므로 $\operatorname{Nm}_K(-1) = -1$이고, 노름이 $1$인 가역원에 $-1$을 곱하면 노름이 $-1$이 됩니다. (1)은 실매장의 값이 $1$보다 큰 가역원의 노름이 $1$이라고만 말합니다. 실이차체에서는 $-1$의 노름이 $1$이어서 사정이 다르고, $\varepsilon_d$의 노름이 $-1$일 수도 있습니다.
:::
