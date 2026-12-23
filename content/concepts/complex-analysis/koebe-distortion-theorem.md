---
title: 쾨베의 왜곡 정리와 성장 정리
title_en: Koebe Distortion and Growth Theorems
aliases: [왜곡 정리, 성장 정리, 쾨베의 왜곡 정리, Koebe distortion theorem, distortion theorem, growth theorem]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "단위 원판에서 단사이고 중심의 값이 0, 미분계수가 1 인 정칙함수는, 절댓값과 도함수의 절댓값이 중심에서의 거리만으로 정해지는 두 수 사이에 있다. 중심이 아닌 점에서 등호가 성립하는 것은 쾨베 함수를 돌린 것뿐이다. 그래서 그런 함수 전체는 국소 유계인 함수족이다."
requires: [bieberbach-second-coefficient, biholomorphic-function, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-derivative, higher-complex-derivatives, complex-plane-as-metric-space, locally-bounded-family, injective-holomorphic-function, disk-automorphisms, natural-logarithm, primitive-and-path-integral, derivative-and-monotonicity, fundamental-theorem-for-complex-valued-functions, properties-of-integral-of-complex-valued-function, koebe-quarter-theorem]
proof: full
sources:
  - ref: qu-univalent-functions
    loc: "Theorem 1.4.1 과 증명 (p.19–20), Theorem 1.4.2 (the Distortion Theorem) (p.20–21), Theorem 1.4.3 (the Growth Theorem), Theorem 1.4.4 (p.21), Theorem 3.1.4 의 증명 (p.35)"
    checked: original
    note: "(1)의 증명, 곧 원판의 자기동형을 합성해 정규화한 뒤 둘째 계수의 어림을 쓰는 길은 Theorem 1.4.1 의 것이다. (2)는 출처처럼 log|f′| 의 반지름 방향의 도함수를 누르는데, 출처는 양쪽을 적분하고 이 항목은 도함수의 부호로 단조를 본다. 출처 p.20 의 적분한 식의 오른쪽 끝에는 분모가 (1 + R)³ 으로 인쇄되어 있어 같은 쪽의 진술의 (1 − r)³ 과 다르다. 성장 정리의 증명은 출처가 다른 책에 넘기고, 두 정리의 진술은 부등식만 적는다. (5)는 Theorem 1.4.4 가 몽텔 정리를 쓰기 전에 말하는 사실이다. p.35 는 정규화하지 않은 함수에 성장 정리를 써서 |f(z)| ≤ |f′(0)||z|/(1 − |z|)² 을 얻으며, (6)의 마지막 부등식에서 단위 원판이고 F(0) = 0 인 경우이다."
  - ref: fornaess-complex-dynamics
    loc: "Theorem 2.2 (Koebe distortion theorem) 와 증명 (p.10), Exercise 2.10, Theorem 2.11 (p.14)"
    checked: original
    note: "같은 이름의 다른 진술이다. 출처의 두 정리는 0 < s < 1 을 정하면 상수 C 가 있어, 단사인 정칙함수가 |z| ≤ s 를 보낸 상의 크기가 단위 원판의 상의 넓이의 제곱근에 C 를 곱한 것 이하라는 것이다. Theorem 2.2 의 증명은 둘째 계수의 어림이 아니라 f′ 의 코시 적분 공식과 코시–슈바르츠 부등식을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
단엽함수(단사인 정칙함수), 정규화한 단엽함수, 돌린 쾨베 함수 $\mathsf{k}_\lambda$는 [[bieberbach-second-coefficient|단엽함수의 둘째 계수]]의 것이고, 단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레와 절댓값은 [[complex-conjugate]]와 [[modulus-of-complex-number]]의 것이다. 정칙함수와 도함수는 [[complex-derivative|복소 미분]], $f''$은 [[higher-complex-derivatives|고계 복소 도함수]]의 것이고, 열린 공 $B(p, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 함수족과 국소 유계는 [[locally-bounded-family|국소 유계인 함수족]]의 것이다.

$f : \mathbb{D} \to \mathbb{C}$를 정규화한 단엽함수, 곧 $f(0) = 0$이고 $f'(0) = 1$인 단사인 정칙함수라 하자. $z \in \mathbb{D}$이고 $r = |z|$이다. 다음이 성립한다.

1. (**로그 도함수의 어림**) $f'(z) \ne 0$이고
   $$
   \left|(1 - r^2)\frac{f''(z)}{f'(z)} - 2\overline{z}\right| \le 4
   $$
   이다. 따라서
   $$
   \left|\frac{z f''(z)}{f'(z)} - \frac{2r^2}{1 - r^2}\right| \le \frac{4r}{1 - r^2}
   $$
   이다.
2. (**왜곡 정리**, distortion theorem)
   $$
   \frac{1 - r}{(1 + r)^3} \le |f'(z)| \le \frac{1 + r}{(1 - r)^3}
   $$
   이다.
3. (**성장 정리**, growth theorem)
   $$
   \frac{r}{(1 + r)^2} \le |f(z)| \le \frac{r}{(1 - r)^2}
   $$
   이다.
4. (**등호**) $z \ne 0$이고 $u = z/r$이라 하자.
   - (i) (2)의 오른쪽 부등식이 $z$에서 등식인 것, (3)의 오른쪽 부등식이 $z$에서 등식인 것은 각각 $f = \mathsf{k}_{\overline{u}}$라는 것과 같은 말이다.
   - (ii) (2)의 왼쪽 부등식이 $z$에서 등식인 것, (3)의 왼쪽 부등식이 $z$에서 등식인 것은 각각 $f = \mathsf{k}_{-\overline{u}}$라는 것과 같은 말이다.

   $z = 0$이면 (2)와 (3)의 부등식은 모든 $f$에서 등식이다.
5. (국소 유계) 정규화한 단엽함수 전체의 집합은 $\mathbb{D}$ 위의 국소 유계인 함수족이다.
6. (아무 원판에서) $p$가 복소수, $R$이 양의 실수, $F : B(p, R) \to \mathbb{C}$가 단사인 정칙함수이고 $w \in B(p, R)$라 하자. $\rho = |w - p|/R$로 두면 $F'(p) \ne 0$, $0 \le \rho < 1$이고
   $$
   \begin{aligned}
   \frac{1 - \rho}{(1 + \rho)^3} &\le \frac{|F'(w)|}{|F'(p)|} \\
   &\le \frac{1 + \rho}{(1 - \rho)^3}, \\
   \frac{\rho}{(1 + \rho)^2} &\le \frac{|F(w) - F(p)|}{R\,|F'(p)|} \\
   &\le \frac{\rho}{(1 - \rho)^2}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $f : \mathbb{D} \to \mathbb{C}$ be a normalized univalent function (holomorphic, injective, $f(0) = 0$, $f'(0) = 1$), let $z \in \mathbb{D}$ and $r = |z|$.

1. $f'(z) \ne 0$ and $\bigl|(1 - r^2)f''(z)/f'(z) - 2\overline{z}\bigr| \le 4$. Hence
   $$
   \left|\frac{z f''(z)}{f'(z)} - \frac{2r^2}{1 - r^2}\right| \le \frac{4r}{1 - r^2}.
   $$
2. (**Distortion theorem**)
   $$
   \frac{1 - r}{(1 + r)^3} \le |f'(z)| \le \frac{1 + r}{(1 - r)^3}.
   $$
3. (**Growth theorem**)
   $$
   \frac{r}{(1 + r)^2} \le |f(z)| \le \frac{r}{(1 - r)^2}.
   $$
4. (**Equality**) Let $z \ne 0$ and $u = z/r$. (i) Equality at $z$ in the upper bound of (2), and equality at $z$ in the upper bound of (3), are each equivalent to $f = \mathsf{k}_{\overline{u}}$. (ii) Equality at $z$ in the lower bound of (2), and equality at $z$ in the lower bound of (3), are each equivalent to $f = \mathsf{k}_{-\overline{u}}$. At $z = 0$ all bounds in (2) and (3) are equalities for every $f$.
5. The set of all normalized univalent functions is a locally bounded family on $\mathbb{D}$.
6. If $F : B(p, R) \to \mathbb{C}$ is holomorphic and injective, $w \in B(p, R)$ and $\rho = |w - p|/R$, then $F'(p) \ne 0$ and
   $$
   \begin{aligned}
   \frac{1 - \rho}{(1 + \rho)^3} &\le \frac{|F'(w)|}{|F'(p)|} \\
   &\le \frac{1 + \rho}{(1 - \rho)^3}, \\
   \frac{\rho}{(1 + \rho)^2} &\le \frac{|F(w) - F(p)|}{R\,|F'(p)|} \\
   &\le \frac{\rho}{(1 - \rho)^2}.
   \end{aligned}
   $$
:::

## 직관

단사인 정칙함수는 원판을 얼마나 심하게 늘이거나 줄일 수 있을까요? 단사라는 조건이 없으면 중심에서 배율이 $1$이어도 다른 점에서는 배율이 $0$일 수도, 아무리 큰 수일 수도 있습니다. 단사이면 배율 $|f'(z)|$가 중심에서의 거리 $r$만으로 정해지는 두 수 사이에 갇힙니다. 함수를 하나도 알지 못해도 쓸 수 있는 어림입니다.

두 한도는 모두 쾨베 함수의 것입니다. 쾨베 함수는 $1$ 쪽으로 갈수록 빠르게 늘어나고, 반대쪽 $-1$로 갈수록 눌립니다. 위쪽 한도는 늘어나는 방향의 값이고 아래쪽 한도는 눌리는 방향의 값입니다.

증명은 둘째 계수의 어림을 중심이 아닌 점으로 옮기는 데서 시작합니다. 원판의 자기동형으로 $z$를 중심 자리로 가져와 다시 정규화하면, 그 함수의 둘째 계수에 $f''(z)/f'(z)$가 나타납니다. 이것이 (1)입니다. 중심에서 $z$까지 반지름을 따라가며 이 어림을 쌓으면 $\ln|f'|$의 어림이 되고, 한 번 더 쌓으면 $|f|$의 어림이 됩니다.

$|f|$를 아래에서 누를 때는 조심할 것이 있습니다. $|f'|$이 크다고 해서 $f$의 값이 $0$에서 멀다는 결론은 바로 나오지 않습니다. 길이 구불구불하면 제자리로 돌아올 수도 있기 때문입니다. 그래서 상 쪽에서 $0$과 $f(z)$를 잇는 곧은 선분을 먼저 놓고, 그것을 원판으로 끌어온 길을 따라갑니다.

## 증명

:::idea
$z$를 중심으로 옮긴 함수의 둘째 계수에 비버바흐의 부등식을 쓰면 (1)이다. 반지름 위에서 $\ln|f'(tu)|$의 도함수는 $uf''(tu)/f'(tu)$의 실수부이므로 (1)이 이것을 위아래로 누른다. (3)의 위쪽은 $f'$의 적분이고, 아래쪽은 쾨베의 $1/4$ 정리로 선분 $[0, f(z)]$가 상에 들 때 그 역상을 따라 잰다.
:::

:::hint
$t$에서의 값이 $\ln\dfrac{1 + t}{(1 - t)^3}$인 함수의 도함수는 $\dfrac{4 + 2t}{1 - t^2}$이고, $\ln\dfrac{1 - t}{(1 + t)^3}$이면 $\dfrac{2t - 4}{1 - t^2}$이다.
:::

:::hint
$H(t) = t/(1 + t)^2$은 $[0, 1]$에서 순증가이고 $H(1) = 1/4$이다. 그러므로 $|f(z)| \ge 1/4$이면 (3)의 왼쪽은 바로 성립한다.
:::

:::proof
**(1).** [[injective-holomorphic-function|단사인 정칙함수]]의 (1)에 의해 $f'(z) \ne 0$이다. [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 $\varphi_{-z}$를 $\varphi$로 쓰자. $\varphi(\zeta) = (\zeta + z)/(1 + \overline{z}\zeta)$이고 $\varphi(0) = z$이며
$$
\varphi'(\zeta) = \frac{1 - r^2}{(1 + \overline{z}\zeta)^2}
$$
이므로 $\varphi'(0) = 1 - r^2$, $\varphi''(0) = -2\overline{z}(1 - r^2)$이다. $\zeta \in \mathbb{D}$에서의 값이
$$
g(\zeta) = \frac{f(\varphi(\zeta)) - f(z)}{(1 - r^2)f'(z)}
$$
인 함수 $g : \mathbb{D} \to \mathbb{C}$는 단사인 정칙함수이고 $g(0) = 0$이다. 연쇄법칙에 의해 $g'(0) = 1$이고
$$
\begin{aligned}
g''(0) &= \frac{f''(z)\varphi'(0)^2 + f'(z)\varphi''(0)}{(1 - r^2)f'(z)} \\
&= (1 - r^2)\frac{f''(z)}{f'(z)} - 2\overline{z}
\end{aligned}
$$
이다. $g$는 정규화한 단엽함수이고 둘째 계수는 $g''(0)/2$이므로, 단엽함수의 둘째 계수의 (4)에 의해 $|g''(0)| \le 4$이다. 이것이 첫째 부등식이다. 양쪽에 $|z|/(1 - r^2)$를 곱하고 $z\overline{z} = r^2$을 쓰면 둘째 부등식이다.

**(가) 반지름 위의 로그.** $u$를 $|u| = 1$인 복소수라 하자. $0 \le t < 1$에서 $f'(tu) \ne 0$이고, 그 위의 실함수
$$
\begin{aligned}
m(t) &= \ln|f'(tu)| \\
&= \tfrac12\ln\bigl(|f'(tu)|^2\bigr)
\end{aligned}
$$
를 생각하자. 여기의 $\ln$은 양의 실수의 [[natural-logarithm|자연로그]]이다. $t$에서의 값이 $f'(tu)$인 함수의 도함수는 $uf''(tu)$이므로([[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)), $|f'(tu)|^2 = \overline{f'(tu)}f'(tu)$의 도함수는 $2\operatorname{Re}\bigl(\overline{f'(tu)}\,uf''(tu)\bigr)$이고
$$
\begin{aligned}
m'(t) &= \frac{\operatorname{Re}\bigl(\overline{f'(tu)}\,uf''(tu)\bigr)}{|f'(tu)|^2} \\
&= \operatorname{Re}\frac{u f''(tu)}{f'(tu)}
\end{aligned}
$$
이다. (1)의 첫째 부등식을 $z = tu$에 쓰고 안쪽에 $u$를 곱하면 $u\overline{tu} = t$이고 $|u| = 1$이므로
$$
\left|(1 - t^2)\frac{uf''(tu)}{f'(tu)} - 2t\right| \le 4
$$
이다. 실수부를 보면
$$
\frac{2t - 4}{1 - t^2} \le m'(t) \le \frac{2t + 4}{1 - t^2}
$$
이다.

**(2).** $z = 0$이면 세 수가 모두 $1$이다. $z \ne 0$이면 $u = z/r$로 두고 (가)를 쓴다. $0 \le t < 1$에서
$$
\begin{aligned}
m_+(t) &= \ln\frac{1 + t}{(1 - t)^3}, \\
m_-(t) &= \ln\frac{1 - t}{(1 + t)^3}
\end{aligned}
$$
로 두면
$$
\begin{aligned}
m_+'(t) &= \frac{1}{1 + t} + \frac{3}{1 - t} = \frac{4 + 2t}{1 - t^2}, \\
m_-'(t) &= -\frac{1}{1 - t} - \frac{3}{1 + t} = \frac{2t - 4}{1 - t^2}
\end{aligned}
$$
이다. 따라서 $m_-'(t) \le m'(t) \le m_+'(t)$이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $m_+ - m$과 $m - m_-$는 단조증가이다. 두 함수의 $0$에서의 값은 $0$이므로 $m_-(r) \le m(r) \le m_+(r)$이다. $\ln$은 순증가이므로 (2)를 얻는다.

**(3)의 오른쪽.** $z = 0$이면 두 쪽이 $0$이다. $z \ne 0$이고 $u = z/r$이라 하자. $t$에서의 값이 $f(tu)$인 함수의 도함수는 $uf'(tu)$이므로 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)과 [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (3)에 의해
$$
\begin{aligned}
|f(z)| &= \Bigl|\int_0^r uf'(tu)\,dt\Bigr| \\
&\le \int_0^r |f'(tu)|\,dt \\
&\le \int_0^r \frac{1 + t}{(1 - t)^3}\,dt
\end{aligned}
$$
이다. $t/(1 - t)^2$의 도함수가 $(1 + t)/(1 - t)^3$이므로 마지막 적분은 $r/(1 - r)^2$이다.

**(3)의 왼쪽.** $z = 0$이면 두 쪽이 $0$이므로 $z \ne 0$이라 하자. $0 \le t \le 1$에서 $H(t) = t/(1 + t)^2$으로 두면
$$
H'(t) = \frac{1 - t}{(1 + t)^3}
$$
이므로 $H$는 $[0, 1)$에서 순증가이고 $H(r) < H(1) = 1/4$이다. $|f(z)| \ge 1/4$이면 $H(r) < |f(z)|$이다.

$w = f(z)$라 하고 $|w| < 1/4$이라 하자. $f$는 단사이므로 $w \ne f(0) = 0$이다. $0 \le \tau \le 1$이면 $|\tau w| < 1/4$이므로 [[koebe-quarter-theorem|쾨베의 1/4 정리]]의 (1)에 의해 $\tau w \in f(\mathbb{D})$이다. $\gamma(\tau) = f^{-1}(\tau w)$로 함수 $\gamma : [0, 1] \to \mathbb{C}$를 정하면 $\gamma(0) = 0$, $\gamma(1) = z$이고, $f^{-1}$은 정칙함수이므로(단사인 정칙함수의 (2)의 (ii)) $\gamma$는 연속미분가능하다. $f(\gamma(\tau)) = \tau w$를 미분하면
$$
f'(\gamma(\tau))\,\gamma'(\tau) = w
$$
이다. $0 < \tau \le 1$이면 $\tau w \ne 0$이므로 $\gamma(\tau) \ne 0$이고, 그런 $\tau$에서 $n(\tau) = |\gamma(\tau)|$는 양수이며 미분가능하고
$$
\begin{aligned}
|n'(\tau)| &= \frac{\bigl|\operatorname{Re}\bigl(\overline{\gamma(\tau)}\,\gamma'(\tau)\bigr)\bigr|}{|\gamma(\tau)|} \\
&\le |\gamma'(\tau)|
\end{aligned}
$$
이다. $n(\tau) < 1$이므로 $H'(n(\tau)) > 0$이고, (2)의 왼쪽 부등식을 점 $\gamma(\tau)$에 쓰면 $H'(n(\tau)) \le |f'(\gamma(\tau))|$이다. 따라서
$$
\begin{aligned}
(H \circ n)'(\tau) &\le H'(n(\tau))\,|\gamma'(\tau)| \\
&\le |f'(\gamma(\tau))|\,|\gamma'(\tau)| \\
&= |w|
\end{aligned}
$$
이다. 이것을 $(\ast)$라 하자. $\tau$에서의 값이 $|w|\tau - H(n(\tau))$인 함수는 $(0, 1]$에서 단조증가이다. $\tau$를 $0$으로 보내면 $n(\tau) \to 0$이므로 이 함수는 $0$으로 가고, 따라서 $(0, 1]$에서 $0$ 이상이다. $\tau = 1$을 넣으면 $H(r) \le |w|$이다.

**(4).** $|\lambda| = 1$이면 $\mathsf{k}_\lambda(z) = z/(1 - \lambda z)^2$이고 $\mathsf{k}_\lambda'(z) = \mathsf{k}'(\lambda z) = (1 + \lambda z)/(1 - \lambda z)^3$이다. $\lambda = \overline{u}$이면 $\lambda z = r$이고 $\lambda = -\overline{u}$이면 $\lambda z = -r$이므로, $\mathsf{k}_{\overline{u}}$는 (2)와 (3)의 오른쪽을, $\mathsf{k}_{-\overline{u}}$는 왼쪽을 $z$에서 등식으로 만든다.

거꾸로를 보이자. $a_2$를 $f$의 둘째 계수라 하면 $m'(0) = \operatorname{Re}(uf''(0)) = 2\operatorname{Re}(ua_2)$이고 $|a_2| \le 2$이다.

- (2)의 오른쪽이 $z$에서 등식이라 하자. $m_+ - m$은 단조증가이고 $0$과 $r$에서 값이 $0$이므로 $[0, r]$에서 $0$이다. $0$에서의 도함수를 견주면 $2\operatorname{Re}(ua_2) = m_+'(0) = 4$이다. $|ua_2| \le 2$이므로 $ua_2 = 2$, 곧 $a_2 = 2\overline{u}$이고, 단엽함수의 둘째 계수의 (5)에 의해 $f = \mathsf{k}_{\overline{u}}$이다.
- (2)의 왼쪽이 $z$에서 등식이면 같은 방법으로 $m - m_-$가 $[0, r]$에서 $0$이고 $2\operatorname{Re}(ua_2) = m_-'(0) = -4$이다. 따라서 $a_2 = -2\overline{u}$이고 $f = \mathsf{k}_{-\overline{u}}$이다.
- (3)의 오른쪽이 $z$에서 등식이면 그 증명의 마지막 부등식도 등식이다. $t \in [0, r]$에서의 값이 $\dfrac{1 + t}{(1 - t)^3} - |f'(tu)|$인 연속함수는 $0$ 이상이고 적분이 $0$이므로 늘 $0$이다(복소수값 함수의 적분의 성질의 (5)). $t = r$에서 (2)의 오른쪽이 등식이므로 $f = \mathsf{k}_{\overline{u}}$이다.
- (3)의 왼쪽이 $z$에서 등식이면 $|w| = H(r) < 1/4$이므로 증명의 둘째 경우이다. $|w|\tau - H(n(\tau))$는 $(0, 1]$에서 단조증가이고 $0$ 이상이며 $\tau = 1$에서 $0$이므로 늘 $0$이다. 그러면 도함수도 $0$이어서 $(\ast)$의 부등식이 모두 등식이다. $\tau = 1$에서 $H'(r)|\gamma'(1)| = |f'(z)||\gamma'(1)|$이고, $f'(z)\gamma'(1) = w \ne 0$에서 $\gamma'(1) \ne 0$이므로 $|f'(z)| = H'(r)$이다. 곧 (2)의 왼쪽이 $z$에서 등식이므로 $f = \mathsf{k}_{-\overline{u}}$이다.

**(5).** $a \in \mathbb{D}$라 하고 $|a| < s < 1$인 실수 $s$를 잡자. $B(a, s - |a|)$의 모든 $z$에서 $|z| < s$이므로, (3)에 의해 모든 정규화한 단엽함수 $f$에서 $|f(z)| \le s/(1 - s)^2$이다. 이 어림은 $f$에 따르지 않는다.

**(6).** 단엽함수의 둘째 계수의 (1)로 $F$를 정규화한 함수를 $f$라 하고 $z = (w - p)/R$로 두면 $|z| = \rho$이고 $F(w) - F(p) = RF'(p)f(z)$, $F'(w) = F'(p)f'(z)$이다. $f$와 $z$에 (2)와 (3)을 쓴다.
:::

## 예시와 반례

:::example[$r = 1/2$에서의 값]
(2)와 (3)에 $r = 1/2$을 넣으면
$$
\begin{gathered}
\frac{4}{27} \le |f'(z)| \le 12, \\
\frac29 \le |f(z)| \le 2
\end{gathered}
$$
입니다. 쾨베 함수는 $z = 1/2$에서 $\mathsf{k}(1/2) = 2$, $\mathsf{k}'(1/2) = 12$이고 $z = -1/2$에서 $\mathsf{k}(-1/2) = -2/9$, $\mathsf{k}'(-1/2) = 4/27$입니다.
:::

:::example[항등함수]
$f(z) = z$이면 (1)의 첫째 부등식은 $2r \le 4$이고, (2)와 (3)은 $z \ne 0$에서 모두 순부등식입니다. (4)에 맞게 이 함수는 돌린 쾨베 함수가 아닙니다.
:::

:::example[다른 원판에서 쓰기]
$F(z) = 1/z$은 $B(2, 2)$에서 단사인 정칙함수이고 $F'(2) = -1/4$입니다. (6)을 $p = 2$, $R = 2$, $w = 1$로 쓰면 $\rho = 1/2$이고 $|F'(1)|$은 $1/27$ 이상 $3$ 이하여야 합니다. 실제 값은 $1$입니다. $|F(1) - F(2)|$의 한도는 $1/9$과 $1$이고 실제 값은 $1/2$입니다.
:::

:::counterexample[단사가 아닌 다항함수]
$f(z) = z + z^2$은 $f(0) = 0$, $f'(0) = 1$이지만 $f'(-1/2) = 0$입니다. (2)의 왼쪽은 $z = -1/2$에서 $4/27 \le 0$이 되어 거짓입니다. 이 함수는 $\mathbb{D}$에서 단사가 아닙니다.
:::

:::counterexample[단사를 빼면 국소 유계가 아니다]
자연수 $n$에 대하여 $z + nz^2$은 $0$에서의 값이 $0$이고 미분계수가 $1$이지만, $z = 1/2$에서의 값 $1/2 + n/4$은 $n$이 커지면 한없이 커집니다. 이 함수들 전체의 함수족은 $1/2$ 둘레의 어떤 원판에서도 한 상수로 눌리지 않습니다.
:::

## 확인 질문

:::check[정규화한 단엽함수 $f$의 상 $f(C(0, r))$는 어떤 원판에 포함됩니까?]
$0 \le |z| \le r$에서 (3)의 오른쪽은 $|z|/(1 - |z|)^2 \le r/(1 - r)^2$이므로 $C(0, r/(1 - r)^2)$에 포함됩니다.
:::

:::check[(3)의 왼쪽에서 $r$을 $1$로 보내면 $1/4$이 됩니다. 이것으로 쾨베의 1/4 정리를 새로 증명한 것이 됩니까?]
아닙니다. (3)의 왼쪽을 증명할 때 선분이 상에 든다는 것을 쾨베의 1/4 정리로 보였으므로, 그렇게 하면 순환이 됩니다.
:::

:::check[(1)에서 $z = 0$을 넣으면 무엇이 됩니까?]
$|f''(0)| \le 4$, 곧 $|a_2| \le 2$입니다. (1)은 비버바흐의 부등식을 원판의 다른 점으로 옮긴 것입니다.
:::
