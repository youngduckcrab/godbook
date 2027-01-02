---
title: 흡수를 없애는 극한
title_en: Limiting Absorption for the Helmholtz Equation
aliases: [극한 흡수 원리, 흡수가 있는 헬름홀츠 방정식, limiting absorption principle, vanishing absorption]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35B40", "35P25"]
level: grad
summary: 매질이 파동을 조금 흡수하면 공간 전체의 유계인 해가 저절로 하나로 정해진다. 흡수를 0 으로 보내면 그 해가 방사하는 해로 고르게 수렴한다는 것을 오차의 크기와 함께 증명하고, 제곱의 적분으로 재면 수렴하지 않는다는 것과 흡수한 에너지의 극한이 내보내는 에너지라는 것을 보인다.
requires: [fundamental-solution-of-the-helmholtz-equation, outgoing-volume-potential, mollification-in-l2, parameter-integrals-over-open-sets, mean-value-property-for-the-helmholtz-equation, fundamental-theorem-for-complex-valued-functions, far-field-pattern, polar-coordinates-in-rn, smooth-bump-functions]
proof: full
sources:
  - ref: graham-spence-vainikko-absorption
    loc: "1절 식 (1.1)–(1.2) p.1"
    checked: original
    note: "−Δu − (k² + iε)u = f 를 흡수가 있는 방정식으로 놓고 ε = 0 인 방정식과 견준다. 출처의 관심은 유계 영역이나 물체의 바깥에서 이산화한 연립방정식을 푸는 데 있다. 공간 전체에서의 이 항목의 진술과 증명은 이 사이트에서 썼다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[26.5] The Green function via direct diagonalization 절, 식 (26.20)–(26.24) pp.126–127"
    checked: original
    note: "에너지에 작은 양의 허수부 i0 을 더해 자유 입자의 그린 함수를 푸리에 적분으로 적고, 극점을 골라 나가는 구면파를 얻는다. 작은 허수부를 0 으로 보내 나가는 해를 고른다는 (2)와 같은 발상이다. 출처는 적분을 유수로 계산하고 극한의 뜻은 따지지 않는다."
  - ref: moiola-spence-acoustic-transmission
    loc: "2.2절 Definition 2.2 뒤의 설명 p.4"
    checked: original
    note: "파수의 허수부가 양수이면 방사 조건을 만족하는 함수가 무한대에서 지수함수로 줄어든다고 적고 다른 책을 가리킨다. (1)의 마지막 어림은 이 항목의 해가 줄어드는 빠르기이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n = 3$, $k > 0$, $R > 0$이고 $Q = B(0, R)$이다. $f : Q \to \mathbb{C}$는 상자마다 적분가능하고 $|f| \le M$이다. $\Phi_\kappa$는 [[fundamental-solution-of-the-helmholtz-equation|헬름홀츠 방정식의 기본해]], $\operatorname{VP}_\kappa f$와 $C_c^2$는 [[outgoing-volume-potential|밖으로 나가는 부피 퍼텐셜]]의 것이다. $r = \lVert x \rVert$로 쓴다. $\varepsilon > 0$에 대하여
$$
\begin{aligned}
\rho_\varepsilon &= \sqrt{\frac{\sqrt{k^4 + \varepsilon^2} + k^2}{2}}, \\
\tau_\varepsilon &= \frac{\varepsilon}{2\rho_\varepsilon}, \quad \kappa_\varepsilon = \rho_\varepsilon + i\tau_\varepsilon
\end{aligned}
$$
로 둔다. $\kappa_\varepsilon^2 = k^2 + i\varepsilon$이고 $\operatorname{Im}\kappa_\varepsilon = \tau_\varepsilon > 0$이며 $|\kappa_\varepsilon - k| \le \dfrac{\varepsilon}{2k}$이다.
$$
u_\varepsilon = \operatorname{VP}_{\kappa_\varepsilon}f, \quad u = \operatorname{VP}_kf
$$
로 쓴다. $u$는 방사하는 해이고 $A$는 그 먼 곳에서의 모양이다. 다음이 성립한다.

1. (**흡수가 있으면 유계인 해가 하나**) 유계인 연속함수 $v : \mathbb{R}^3 \to \mathbb{C}$가 모든 $\varphi \in C_c^2$에서
   $$
   \begin{aligned}
   &-\int_{\mathbb{R}^3}v\,\bigl(\operatorname{lap}\varphi + (k^2 + i\varepsilon)\varphi\bigr) \\
   &\quad = \int_Qf\varphi
   \end{aligned}
   $$
   를 만족하는 것은 정확히 $v = u_\varepsilon$일 때이다. 방사 조건은 필요하지 않다. 또 $r > R$에서
   $$
   |u_\varepsilon(x)| \le \frac{R^3M}{3(r - R)}e^{-\tau_\varepsilon(r - R)}
   $$
   이다.
2. (**극한은 방사하는 해**) 모든 $x \in \mathbb{R}^3$과 $j$에서
   $$
   \begin{aligned}
   |u_\varepsilon(x) - u(x)| &\le \frac{R^3M}{6k}\,\varepsilon, \\
   |\partial_j(u_\varepsilon - u)(x)| &\le \frac{R^3M}{3}\,\varepsilon
   \end{aligned}
   $$
   이다. 따라서 $\varepsilon \to 0+$일 때 $u_\varepsilon$과 그 일계 편도함수는 $\mathbb{R}^3$ 전체에서 고르게 $u$와 $u$의 편도함수로 수렴한다.
3. (**반대 부호**) (1)에서 $k^2 + i\varepsilon$을 $k^2 - i\varepsilon$으로 바꾼 식을 만족하는 유계인 연속함수도 정확히 하나이고, $\varepsilon \to 0+$일 때 $\mathbb{R}^3$에서 고르게
   $$
   \int_{Q - \{x\}}\overline{\Phi_k(x - y)}\,f(y)\,dy
   $$
   로 수렴한다. $\lVert x \rVert > R$에서 이 극한의 켤레는 방사하는 해이다.
4. (**제곱의 적분으로는 수렴하지 않는다**)
   - (i) $\int_{\mathbb{R}^3}|u_\varepsilon|^2 < \infty$이다.
   - (ii) $\rho \to \infty$일 때
     $$
     \frac{1}{\rho}\int_{B(0, \rho)}|u|^2 \to \int_{\mathbb{S}^2}|A|^2\,d\sigma
     $$
     이다. 따라서 $A \ne 0$이면 $\int_{\mathbb{R}^3}|u|^2 = \infty$이고 모든 $\varepsilon > 0$에서 $\int_{\mathbb{R}^3}|u_\varepsilon - u|^2 = \infty$이다.
5. (**흡수한 에너지**) $\varepsilon \to 0+$일 때
   $$
   \varepsilon\int_{\mathbb{R}^3}|u_\varepsilon|^2 \to k\int_{\mathbb{S}^2}|A|^2\,d\sigma
   $$
   이다. 오른쪽은 $u$가 큰 구면 밖으로 내보내는 유량이다.
:::

:::english
Let $n = 3$, $k > 0$, $R > 0$, $Q = B(0, R)$, and let $f : Q \to \mathbb{C}$ be integrable on every box with $|f| \le M$. $\Phi_\kappa$ is the fundamental solution of the Helmholtz equation; $\operatorname{VP}_\kappa f$ and $C_c^2$ are those of the entry on the outgoing volume potential; $r = \lVert x \rVert$. For $\varepsilon > 0$ put
$$
\begin{aligned}
\rho_\varepsilon &= \sqrt{\frac{\sqrt{k^4 + \varepsilon^2} + k^2}{2}}, \\
\tau_\varepsilon &= \frac{\varepsilon}{2\rho_\varepsilon}, \quad \kappa_\varepsilon = \rho_\varepsilon + i\tau_\varepsilon .
\end{aligned}
$$
Then $\kappa_\varepsilon^2 = k^2 + i\varepsilon$, $\operatorname{Im}\kappa_\varepsilon = \tau_\varepsilon > 0$ and $|\kappa_\varepsilon - k| \le \dfrac{\varepsilon}{2k}$. Write
$$
u_\varepsilon = \operatorname{VP}_{\kappa_\varepsilon}f, \quad u = \operatorname{VP}_kf .
$$
$u$ is an outgoing solution; $A$ is its far field pattern.

1. (**With absorption there is one bounded solution**) A bounded continuous $v : \mathbb{R}^3 \to \mathbb{C}$ satisfies
   $$
   \begin{aligned}
   &-\int_{\mathbb{R}^3}v\,\bigl(\operatorname{lap}\varphi + (k^2 + i\varepsilon)\varphi\bigr) \\
   &\quad = \int_Qf\varphi
   \end{aligned}
   $$
   for all $\varphi \in C_c^2$ if and only if $v = u_\varepsilon$. No radiation condition is needed. For $r > R$
   $$
   |u_\varepsilon(x)| \le \frac{R^3M}{3(r - R)}e^{-\tau_\varepsilon(r - R)} .
   $$
2. (**The limit is the outgoing solution**) For all $x \in \mathbb{R}^3$ and $j$
   $$
   \begin{aligned}
   |u_\varepsilon(x) - u(x)| &\le \frac{R^3M}{6k}\,\varepsilon, \\
   |\partial_j(u_\varepsilon - u)(x)| &\le \frac{R^3M}{3}\,\varepsilon .
   \end{aligned}
   $$
   Hence $u_\varepsilon$ and its first derivatives converge to $u$ and its derivatives uniformly on all of $\mathbb{R}^3$ as $\varepsilon \to 0+$.
3. (**The other sign**) With $k^2 - i\varepsilon$ in place of $k^2 + i\varepsilon$ in (1) there is again exactly one bounded continuous function, and as $\varepsilon \to 0+$ it converges uniformly on $\mathbb{R}^3$ to
   $$
   \int_{Q - \{x\}}\overline{\Phi_k(x - y)}\,f(y)\,dy .
   $$
   For $\lVert x \rVert > R$ the conjugate of this limit is an outgoing solution.
4. (**No convergence in mean square**)
   - (i) $\int_{\mathbb{R}^3}|u_\varepsilon|^2 < \infty$.
   - (ii) As $\rho \to \infty$,
     $$
     \frac{1}{\rho}\int_{B(0, \rho)}|u|^2 \to \int_{\mathbb{S}^2}|A|^2\,d\sigma .
     $$
     Hence, if $A \ne 0$, then $\int_{\mathbb{R}^3}|u|^2 = \infty$ and $\int_{\mathbb{R}^3}|u_\varepsilon - u|^2 = \infty$ for every $\varepsilon > 0$.
5. (**Absorbed energy**) As $\varepsilon \to 0+$,
   $$
   \varepsilon\int_{\mathbb{R}^3}|u_\varepsilon|^2 \to k\int_{\mathbb{S}^2}|A|^2\,d\sigma .
   $$
   The right side is the flux that $u$ sends out through large spheres.
:::

## 직관

방사 조건은 처음 보면 인위적입니다. 나가는 파동만 골라내려고 무한히 먼 곳에 조건을 붙였기 때문입니다. 그런데 실제의 공기는 소리를 조금씩 흡수합니다. 흡수가 아주 조금이라도 있으면 먼 곳에서 들어오는 파동은 생각할 수 없습니다. 거꾸로 따라가면 먼 곳으로 갈수록 지수로 커져야 하기 때문입니다. 그래서 흡수가 있는 방정식에서는 유계라는 조건 하나로 해가 정해지고, 그것은 나가면서 줄어드는 파동입니다.

이제 흡수를 천천히 없앱니다. 해가 어디로 가는지는 이미 정해져 있습니다. 나가는 쪽입니다. 방사 조건을 몰랐더라도 이 방법으로 같은 해를 찾았을 것입니다. 부호 $+i\varepsilon$은 시간 인수가 $e^{-i\sigma t}$일 때의 흡수이고, 반대 부호는 파동을 키우는 매질에 해당합니다. 그쪽에서 극한을 잡으면 들어오는 파동이 나옵니다.

극한은 어떤 뜻에서 좋고 어떤 뜻에서는 나쁩니다. 점마다의 값은 공간 어디에서나 같은 빠르기로 가까워집니다. 그러나 파동이 가진 에너지를 공간 전체에서 더하면 이야기가 다릅니다. 흡수가 있을 때는 유한하던 것이, 흡수가 없으면 구면마다 같은 만큼 남아 있어 한없이 커집니다.

(5)는 둘을 잇습니다. 흡수가 약하면 파동은 더 멀리 가서 천천히 사라지지만, 결국 사라지는 양은 내보낸 양과 같습니다. 그래서 흡수한 총량은 흡수의 세기가 $0$으로 가도 $0$으로 가지 않습니다.

## 증명

:::idea
$\operatorname{Im}\kappa \ge 0$인 곳에서 $e^{i\kappa s}$는 $\kappa$에 대하여 천천히 바뀐다. 이것으로 기본해의 차를 $x$와 상관없이 어림한다. 유일성은 흡수가 있을 때의 유계인 해가 $0$뿐이라는 것에서 나온다.
:::

:::hint
$\kappa_\varepsilon^2 - k^2 = i\varepsilon$을 $(\kappa_\varepsilon - k)(\kappa_\varepsilon + k)$로 나눈다.
:::

:::hint
(5)에는 약한 식의 시험함수로 $u_\varepsilon$의 켤레를 멀리에서 잘라 낸 것을 넣는다.
:::

:::proof
**$\kappa_\varepsilon$.** $\rho_\varepsilon^2 - \tau_\varepsilon^2 = k^2$과 $2\rho_\varepsilon\tau_\varepsilon = \varepsilon$은 직접 계산한다($\rho_\varepsilon^2 \cdot \frac{\sqrt{k^4 + \varepsilon^2} - k^2}{2} = \frac{\varepsilon^2}{4}$이다). $\rho_\varepsilon \ge k$이므로 $|\kappa_\varepsilon + k| \ge 2k$이고 $|\kappa_\varepsilon - k| = \frac{\varepsilon}{|\kappa_\varepsilon + k|} \le \frac{\varepsilon}{2k}$이다.

**(1).** $\kappa = \kappa_\varepsilon$로 쓰자. 부피 퍼텐셜의 (1)의 (i)에서 한 번 더 부분적분하면 $u_\varepsilon$은 적은 식을 만족하고, 그 항목의 (3)의 (i)에 의해 유계이다. $v$도 그렇다면 $w = v - u_\varepsilon$은 유계이고 연속이며 모든 $\varphi \in C_c^2$에서 $\int w(\operatorname{lap}\varphi + \kappa^2\varphi) = 0$이다. $w^{[\delta]}(x) = \int\varrho_\delta(x - y)w(y)\,dy$로 매끄럽게 하자. [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (4)에 의해 $w^{[\delta]}$은 매끄럽다. [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)에 의해 적분 안에서 미분할 수 있으므로 $\operatorname{lap} w^{[\delta]} + \kappa^2w^{[\delta]} = 0$이다. $\varrho_\delta \ge 0$이고 그 적분이 $1$이므로 $|w|$의 상한은 $|w^{[\delta]}|$의 상한이기도 하여 $w^{[\delta]}$은 유계이다. [[mean-value-property-for-the-helmholtz-equation|헬름홀츠 방정식의 평균값 성질]]의 (4)에 의해 $w^{[\delta]} = 0$이다. $\delta \to 0$이면 $w^{[\delta]}(x) \to w(x)$이므로 $w = 0$이다.

$r > R$이고 $y \in Q$이면 $\lVert x - y \rVert \ge r - R$이므로 $|\Phi_\kappa(x - y)| \le \frac{1}{4\pi(r - R)}e^{-\tau_\varepsilon(r - R)}$이고, $Q$의 부피 $\frac{4\pi}{3}R^3$과 $M$을 곱하면 어림이 나온다.

**(2).** $s > 0$이라 하자. $\operatorname{Im}\zeta \ge 0$이면 $|e^{i\zeta s}| \le 1$이다. $k$와 $\kappa_\varepsilon$을 잇는 선분 $\zeta(t) = k + t(\kappa_\varepsilon - k)$($0 \le t \le 1$)에서 $\operatorname{Im}\zeta(t) \ge 0$이고 $|\zeta(t)| \le |\kappa_\varepsilon|$이다($|\kappa_\varepsilon| \ge k$이다). [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)에서
$$
\begin{aligned}
&|e^{i\kappa_\varepsilon s} - e^{iks}| \\
&\ = \Bigl|\int_0^1is(\kappa_\varepsilon - k)e^{i\zeta(t)s}\,dt\Bigr| \\
&\ \le s|\kappa_\varepsilon - k|
\end{aligned}
$$
이므로 $|\Phi_{\kappa_\varepsilon}(z) - \Phi_k(z)| \le \frac{1}{4\pi}|\kappa_\varepsilon - k| \le \frac{\varepsilon}{8\pi k}$이다. $|f| \le M$과 $Q$의 부피를 곱하면 첫 어림이다.

도함수는 $\partial_j\Phi_\kappa(z) = \frac{z_j}{s} \cdot \frac{p_s(\kappa)}{4\pi s^2}$, $s = \lVert z \rVert$, $p_s(\zeta) = (i\zeta s - 1)e^{i\zeta s}$이다. $t$의 함수 $p_s(\zeta(t))$의 도함수는 $-\zeta(t)s^2e^{i\zeta(t)s}(\kappa_\varepsilon - k)$이므로
$$
\begin{aligned}
&|p_s(\kappa_\varepsilon) - p_s(k)| \\
&\ \le s^2|\kappa_\varepsilon||\kappa_\varepsilon - k| \\
&\ = s^2\varepsilon\,\frac{|\kappa_\varepsilon|}{|\kappa_\varepsilon + k|} \\
&\ \le s^2\varepsilon
\end{aligned}
$$
이다. 마지막은 $|\kappa_\varepsilon + k|^2 = |\kappa_\varepsilon|^2 + 2k\rho_\varepsilon + k^2$에서 나온다. 따라서 $|\partial_j(\Phi_{\kappa_\varepsilon} - \Phi_k)| \le \frac{\varepsilon}{4\pi}$이고, 부피 퍼텐셜의 (1)의 (i)의 식에서 둘째 어림이 나온다.

**(3).** $v$가 $k^2 - i\varepsilon$의 식을 만족하는 것은 정확히 $\overline{v}$가 $f$를 $\overline{f}$로 바꾼 (1)의 식을 만족할 때이다. 따라서 그런 함수는 $\overline{\operatorname{VP}_{\kappa_\varepsilon}\overline{f}}$ 하나이고, (2)에 의해 $\overline{\operatorname{VP}_k\overline{f}}$로 고르게 수렴한다. 이것이 적은 적분이고 그 켤레는 방사하는 해이다.

**(4).** (i) $u_\varepsilon$은 연속이고 $r \ge R + 1$에서 (1)에 의해 지수로 줄어든다. (ii) [[far-field-pattern|먼 곳에서의 모양]]의 (2)에 의해 $S(s) = \int_{\lVert x \rVert = s}|u|^2\,d\sigma$는 $s \to \infty$에서 $\int_{\mathbb{S}^2}|A|^2\,d\sigma$로 수렴하고, [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)에 의해 $\int_{B(0, \rho)}|u|^2 = \int_0^\rho S(s)\,ds$이다. 수렴하는 연속함수의 평균은 같은 극한으로 간다. $A \ne 0$이면 $A$가 연속이므로 극한은 양수이고 $\int_{\mathbb{R}^3}|u|^2 = \infty$이다. $|u|^2 \le 2|u_\varepsilon|^2 + 2|u_\varepsilon - u|^2$이므로 마지막 말은 (i)에서 나온다.

**(5).** 자연수 $m > R$에 대하여 $\eta_m(x)$를 $\lVert x \rVert \le m$에서 $1$, $\lVert x \rVert \ge m + 1$에서 $0$이고 $0 \le \eta_m \le 1$이며 $\lVert \operatorname{grad}\eta_m \rVert$이 $m$과 상관없는 수 $L$ 이하인 매끄러운 함수라 하자([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (3)의 이음 함수를 평행이동하여 $\lVert x \rVert$와 합성한다). 부피 퍼텐셜의 (1)의 (i)의 식에 $\varphi = \eta_m\overline{u_\varepsilon} \in C_c^1$을 넣고 허수부를 잡으면
$$
\begin{aligned}
&\int_{\mathbb{R}^3}\operatorname{Im}\bigl(\overline{u_\varepsilon}\operatorname{grad} u_\varepsilon\bigr) \cdot \operatorname{grad}\eta_m \\
&\quad - \varepsilon\int_{\mathbb{R}^3}\eta_m|u_\varepsilon|^2 \\
&\ = \int_Q\operatorname{Im}(\overline{u_\varepsilon}f)
\end{aligned}
$$
이다. $s = \lVert z \rVert$에서 $|\partial_j\Phi_{\kappa_\varepsilon}(z)| \le \frac{|\kappa_\varepsilon|s + 1}{4\pi s^2}e^{-\tau_\varepsilon s}$이므로 $\partial_ju_\varepsilon$도 $r \ge R + 1$에서 $e^{-\tau_\varepsilon(r - R)}$의 상수배 이하이다. $m \to \infty$이면 첫 적분은 껍질 $m \le \lVert x \rVert \le m + 1$ 위의 것이므로 $0$으로 간다. 따라서
$$
\varepsilon\int_{\mathbb{R}^3}|u_\varepsilon|^2 = -\int_Q\operatorname{Im}(\overline{u_\varepsilon}f)
$$
이다. $\varepsilon \to 0+$이면 (2)에 의해 오른쪽은 $-\int_Q\operatorname{Im}(\overline{u}f)$로 가고, 이것은 부피 퍼텐셜의 (1)의 (iv)에 의해 $u$의 유량, 곧 먼 곳에서의 모양의 (2)에 의해 $k\int_{\mathbb{S}^2}|A|^2\,d\sigma$이다.
:::

## 예시와 반례

:::example[마찰이 있는 파동방정식]
파동방정식에 마찰을 넣어 $\partial_t\partial_tw + 2b\,\partial_tw = c^2\operatorname{lap} w$라 하고($b > 0$) $w = \operatorname{Re}(u(x)e^{-i\sigma t})$를 넣으면 $\operatorname{lap} u + \Bigl(\frac{\sigma^2}{c^2} + i\frac{2b\sigma}{c^2}\Bigr)u = 0$입니다. 곧 $k = \frac{\sigma}{c}$, $\varepsilon = \frac{2b\sigma}{c^2} > 0$입니다. 시간 인수를 $e^{i\sigma t}$로 적으면 $\varepsilon$의 부호가 바뀌므로, 어느 쪽이 흡수인지는 시간 인수를 함께 적어야 압니다.
:::

:::example[파동이 얼마나 멀리 가는가]
$k = 10$, $\varepsilon = 1$이면 $\rho_\varepsilon \approx 10.000$, $\tau_\varepsilon \approx 0.05000$입니다. 진폭이 퍼지는 것 말고도 $e^{-0.05r}$로 줄어들어, 거리 $20$마다 $e^{-1} \approx 0.37$배가 됩니다. 그 거리는 약 $32$ 파장입니다. 이보다 가까운 곳에서는 흡수가 없는 해와 거의 같습니다.
:::

:::counterexample[흡수가 없으면 유계라는 것으로 모자란다]
(1)에서 $\varepsilon = 0$으로 두면 유일하지 않습니다. $\frac{\sin(kr)}{r}$은 $\mathbb{R}^3$ 전체에서 유계인 해이므로 $u$에 얼마든지 더할 수 있습니다. $\varepsilon > 0$일 때 이것에 해당하는 $\frac{\sin(\kappa_\varepsilon r)}{r}$은 멀리에서 지수로 커져 유계가 아닙니다.
:::

:::counterexample[고르게 수렴하므로 적분도 수렴한다고 하기]
(2)의 수렴은 $\mathbb{R}^3$ 전체에서 고르지만, (4)에서 보듯 $A \ne 0$이면 $\int|u_\varepsilon - u|^2$은 늘 $\infty$입니다. 차가 점마다 작아도 공간이 끝없이 넓으면 더한 값은 작지 않을 수 있습니다.
:::

## 확인 질문

:::check[$u_\varepsilon - u$는 $r \to \infty$에서 어떻게 되나요?]
$\varepsilon$을 고정하면 $u_\varepsilon$은 지수로, $u$는 $\frac{1}{r}$의 빠르기로 줄어들므로 차도 $\frac{1}{r}$의 상수배 이하입니다. 먼 곳에서 차는 거의 $-u$입니다.
:::

:::check[$A = 0$이면 (5)의 극한은 무엇이고 왜 그런가요?]
$0$입니다. 밖으로 내보내는 에너지가 없기 때문입니다. 이때 $\lVert x \rVert > R$에서 $u = 0$입니다.
:::
