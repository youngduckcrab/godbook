---
title: 바일의 보조정리
title_en: Weyl's Lemma
aliases: [약한 조화함수의 매끄러움, 매끄러운 무게로 하는 평균값 성질, Weyl's lemma, weakly harmonic function]
kind: theorem
field: partial-differential-equations
msc: ["35B65", "31B05", "35D30"]
level: undergrad
summary: "열린집합의 𝐋² 의 원소가 모든 시험함수의 라플라시안과 직교하면, 그 원소는 매끄러운 조화함수가 준다. 반지름이 바뀔 때 둥근 무게가 변하는 빠르기가 콤팩트 받침을 갖는 함수의 라플라시안이라는 등식으로 증명한다. 같은 등식에서 조화함수는 매끄러운 무게로 한 평균과 같다는 것이 나온다."
requires: [norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, open-ball, mollification-in-l2, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, integral-on-an-open-set, vector-fields-and-forms, harmonic-function-in-rn, smooth-map-on-a-subset, sobolev-space-h1, smooth-bump-functions, fundamental-theorem-of-calculus-second-form, derivative-and-monotonicity, rules-for-k-times-continuously-differentiable-maps, derivative-rules, chain-rule, heine-borel-in-rn, taylor-theorem, divergence-theorem-on-familiar-regions, boundary-of-a-cube, change-of-variables-on-open-sets, cauchy-schwarz-inequality, weak-derivative]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절 A review on the Laplace equation, Corollary 1.12 (p.14), 식 (1.15) (p.13), 식 (1.19) (p.16)"
    checked: original
    note: "Corollary 1.12 는 𝐇¹ 의 원소가 약한 뜻으로 조화이면 안에서 매끄럽다는 것과 유계일 때의 어림이다. 출처는 공의 푸아송 핵으로 적은 표현 (1.15)를 쓴다. 이 항목은 𝐋² 의 원소에서 시작하고, 푸아송 핵을 쓰지 않고 매끄러운 무게 ϱ_ε 를 반지름으로 미분하는 등식 (1)로 증명한다. (4)의 등식은 공 위의 평균에 관한 식 (1.19)에서 무게를 ϱ_ε 로 바꾼 것이다."
  - ref: dionne-partial-differential-equations
    loc: "Mean Value Theorem 의 역 (label laplace_MVT_conv), laplace.tex:183–307; Elliptic Regularity Theorem 의 따름정리, elliptic.tex:5191–5197"
    checked: original
    note: "앞의 것은 반지름에만 따르는 매끄러운 무게로 평균하면 조화함수가 그대로 나온다는 것을 구면 위의 평균값 성질에서 보이고, 그 식으로 매끄러움을 얻는다. (4)와 같은 등식이다. 뒤의 것은 오른쪽이 매끄러우면 타원형 방정식의 초함수 해가 매끄럽다는 것으로, 라플라시안이고 오른쪽이 0 인 경우가 (3)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $\Omega$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이고 유계가 아니어도 되며 공집합이어도 된다. $C(x, R)$는 [[open-ball|닫힌 공]]이다. 무게 $\varrho_\varepsilon$과 $\Omega_{[\varepsilon]}$은 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 것이고, $\mathcal{R}^2(\Omega)$와 $C_c^\infty(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 것이다. $\int_\Omega$는 [[integral-on-an-open-set|열린집합 위의 적분]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], 매끄러운 함수는 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다.

**무게의 변화를 재는 함수.** $c_n$과 $\lambda$가 $\varrho_\varepsilon$의 식에 나온 양수와 함수일 때, $s \in \mathbb{R}$에서 $b(s) = c_n\lambda(1 - s)$로 둔다. 그러면 $\varrho_\varepsilon(x) = \varepsilon^{-n}b(\lVert x \rVert^2/\varepsilon^2)$이다. 양수 $\varepsilon$과 $x \in \mathbb{R}^n$에 대하여
$$
\Psi_\varepsilon(x) = -\frac{\varepsilon^{2-n}}{2}\int_1^{\lVert x \rVert^2/\varepsilon^2} b(s)\,ds
$$
로 둔다. 오른쪽은 방향이 있는 적분이고, $\lVert x \rVert < \varepsilon$이면 $-\int_1^{\sigma} b = \int_\sigma^1 b$이다.

1. (무게의 변화) $\varepsilon$은 양수이다.
   - (i) $\Psi_\varepsilon : \mathbb{R}^n \to \mathbb{R}$는 매끄럽고 $\Psi_\varepsilon \ge 0$이며, $\Psi_\varepsilon(x) > 0$인 것은 정확히 $\lVert x \rVert < \varepsilon$일 때이다.
   - (ii) $x \in \mathbb{R}^n$이면, $t > 0$에서의 값이 $\varrho_t(x)$인 함수는 $\varepsilon$에서 미분가능하고 그 미분계수는 $\varepsilon^{-1}(\operatorname{lap} \Psi_\varepsilon)(x)$이다.
   - (iii) $0 < a < R$이면 실수 $M \ge 0$이 있어, $[a, R]$의 모든 $\varepsilon$, $\eta$와 모든 $x \in \mathbb{R}^n$에서
     $$
     \begin{aligned}
     &\Bigl|\varrho_\eta(x) - \varrho_\varepsilon(x) \\
     &\qquad - \frac{\eta - \varepsilon}{\varepsilon}(\operatorname{lap} \Psi_\varepsilon)(x)\Bigr| \\
     &\quad \le M(\eta - \varepsilon)^2
     \end{aligned}
     $$
     이다.
2. (무게를 준 평균의 변화) $w : \Omega \to \mathbb{R}$가 두 번 연속미분가능하고 $x \in \Omega$이며 $R$는 $C(x, R) \subseteq \Omega$인 양수라 하자. $0 < \varepsilon \le R$에서
   $$
   m(\varepsilon) = \int_\Omega w(y)\,\varrho_\varepsilon(x - y)\,dy
   $$
   로 정한 함수 $m : (0, R] \to \mathbb{R}$는 미분가능하고
   $$
   \begin{aligned}
   &m'(\varepsilon) \\
   &\ = \frac{1}{\varepsilon}\int_\Omega (\operatorname{lap} w)(y)\,\Psi_\varepsilon(x - y)\,dy
   \end{aligned}
   $$
   이며, $\varepsilon \to 0$일 때 $m(\varepsilon) \to w(x)$이다.
3. (바일의 보조정리) $u \in \mathbf{L}^2(\Omega)$가 모든 $\varphi \in C_c^\infty(\Omega)$에 대하여 $\langle u, J_\Omega(\operatorname{lap} \varphi) \rangle = 0$을 만족한다고 하자.
   - (i) $\Omega$ 위의 조화함수 $h$가 정확히 하나 있어, $h \in \mathcal{R}^2(\Omega)$이고 $u = J_\Omega h$이다. $h$는 매끄럽다.
   - (ii) $C(x, \varepsilon) \subseteq \Omega$인 모든 $x$와 양수 $\varepsilon$에서
     $$
     h(x) = \langle u, J_\Omega(\varrho_\varepsilon(x - \cdot)) \rangle
     $$
     이다. $\varrho_\varepsilon(x - \cdot)$는 $y \in \Omega$에서의 값이 $\varrho_\varepsilon(x - y)$인 함수이다.
   - (iii) 거꾸로 $h \in \mathcal{R}^2(\Omega)$가 $\Omega$ 위의 조화함수이면 $u = J_\Omega h$는 이 번호의 가정을 만족한다.
4. (고전적 조화함수) $h$가 $\Omega$ 위의 조화함수이면 $h$는 매끄럽고, $C(x, \varepsilon) \subseteq \Omega$인 모든 $x$와 양수 $\varepsilon$에서
   $$
   h(x) = \int_\Omega h(y)\,\varrho_\varepsilon(x - y)\,dy
   $$
   이다.
5. (약한 기울기로) $u \in \mathbf{H}^1(\Omega)$([[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]])에 대하여, (3)의 가정은 정확히 모든 $\varphi \in C_c^\infty(\Omega)$에서
   $$
   \sum_{j=1}^{n} \langle \mathsf{D}_j u, J_\Omega(\partial_j\varphi) \rangle = 0
   $$
   이라는 것이다.

함수 $b$와 $\Psi_\varepsilon$의 이름은 이 단원에서만 쓴다.
:::

:::english
Let $n$ be a natural number and let $\Omega \subseteq \mathbb{R}^n$ be open, possibly unbounded or empty. Let $\varrho_\varepsilon$ be the standard smooth weight supported in the closed ball of radius $\varepsilon$ about the origin.

**The function measuring the change of the weight.** With $c_n$ and $\lambda$ the positive number and the function in the formula of $\varrho_\varepsilon$, put $b(s) = c_n\lambda(1 - s)$ for $s \in \mathbb{R}$. Then $\varrho_\varepsilon(x) = \varepsilon^{-n}b(\lVert x \rVert^2/\varepsilon^2)$. For $\varepsilon > 0$ and $x \in \mathbb{R}^n$ put
$$
\Psi_\varepsilon(x) = -\frac{\varepsilon^{2-n}}{2}\int_1^{\lVert x \rVert^2/\varepsilon^2} b(s)\,ds,
$$
an oriented integral, where $-\int_1^{\sigma} b = \int_\sigma^1 b$ if $\lVert x \rVert < \varepsilon$.

1. (Change of the weight) Let $\varepsilon > 0$.
   - (i) $\Psi_\varepsilon : \mathbb{R}^n \to \mathbb{R}$ is smooth, $\Psi_\varepsilon \ge 0$, and $\Psi_\varepsilon(x) > 0$ exactly when $\lVert x \rVert < \varepsilon$.
   - (ii) For $x \in \mathbb{R}^n$ the function whose value at $t > 0$ is $\varrho_t(x)$ is differentiable at $\varepsilon$ with derivative $\varepsilon^{-1}(\operatorname{lap} \Psi_\varepsilon)(x)$.
   - (iii) If $0 < a < R$, there is $M \ge 0$ such that for all $\varepsilon, \eta \in [a, R]$ and all $x \in \mathbb{R}^n$
     $$
     \begin{aligned}
     &\Bigl|\varrho_\eta(x) - \varrho_\varepsilon(x) \\
     &\qquad - \frac{\eta - \varepsilon}{\varepsilon}(\operatorname{lap} \Psi_\varepsilon)(x)\Bigr| \\
     &\quad \le M(\eta - \varepsilon)^2.
     \end{aligned}
     $$
2. (Change of a weighted mean) Let $w : \Omega \to \mathbb{R}$ be twice continuously differentiable, $x \in \Omega$, and let $R > 0$ satisfy $C(x, R) \subseteq \Omega$. The function $m : (0, R] \to \mathbb{R}$ given by
   $$
   m(\varepsilon) = \int_\Omega w(y)\,\varrho_\varepsilon(x - y)\,dy
   $$
   is differentiable with
   $$
   \begin{aligned}
   &m'(\varepsilon) \\
   &\ = \frac{1}{\varepsilon}\int_\Omega (\operatorname{lap} w)(y)\,\Psi_\varepsilon(x - y)\,dy,
   \end{aligned}
   $$
   and $m(\varepsilon) \to w(x)$ as $\varepsilon \to 0$.
3. (Weyl's lemma) Let $u \in \mathbf{L}^2(\Omega)$ satisfy $\langle u, J_\Omega(\operatorname{lap} \varphi) \rangle = 0$ for every $\varphi \in C_c^\infty(\Omega)$.
   - (i) There is exactly one harmonic function $h$ on $\Omega$ with $h \in \mathcal{R}^2(\Omega)$ and $u = J_\Omega h$. It is smooth.
   - (ii) For all $x$ and $\varepsilon > 0$ with $C(x, \varepsilon) \subseteq \Omega$
     $$
     h(x) = \langle u, J_\Omega(\varrho_\varepsilon(x - \cdot)) \rangle,
     $$
     where $\varrho_\varepsilon(x - \cdot)$ is the function with value $\varrho_\varepsilon(x - y)$ at $y \in \Omega$.
   - (iii) Conversely, if $h \in \mathcal{R}^2(\Omega)$ is harmonic on $\Omega$, then $u = J_\Omega h$ satisfies the hypothesis of this part.
4. (Classical harmonic functions) If $h$ is a harmonic function on $\Omega$, then $h$ is smooth, and for all $x$ and $\varepsilon > 0$ with $C(x, \varepsilon) \subseteq \Omega$
   $$
   h(x) = \int_\Omega h(y)\,\varrho_\varepsilon(x - y)\,dy.
   $$
5. (In terms of the weak gradient) For $u \in \mathbf{H}^1(\Omega)$ the hypothesis of (3) holds exactly when, for every $\varphi \in C_c^\infty(\Omega)$,
   $$
   \sum_{j=1}^{n} \langle \mathsf{D}_j u, J_\Omega(\partial_j\varphi) \rangle = 0.
   $$

The names $b$ and $\Psi_\varepsilon$ are used only in this unit.
:::

## 직관

$\operatorname{lap} h = 0$이라고 말하려면 $h$를 두 번 미분할 수 있어야 합니다. 그런데 양변에 시험함수 $\varphi$를 곱해 적분하고 미분을 $\varphi$ 쪽으로 옮기면 $\int h \operatorname{lap} \varphi = 0$이 되고, 이 식에는 $h$의 미분이 없습니다. 바일의 보조정리는 이 약한 식만 만족해도 사실은 미분할 수 있는 조화함수였다고 말합니다. $\mathbf{L}^2(\Omega)$의 원소는 점에서의 값도 없으므로, 얻는 것이 많습니다.

증명은 평균의 눈으로 보면 단순합니다. 점 $x$의 둘레를 반지름 $\varepsilon$인 둥근 무게로 평균합니다. 반지름을 조금 키우면 무게가 안에서 밖으로 조금 옮겨 가는데, 이 이동은 $\Psi_\varepsilon$의 라플라시안으로 적힙니다. 라플라시안과 직교하는 $u$는 이 이동을 느끼지 못합니다. 그래서 평균은 반지름에 따르지 않고, 이 값을 $h(x)$라 하면 됩니다. 무게가 매끄러우므로 평균은 $x$에 대하여 매끄럽습니다.

열이 퍼지는 모습에 빗댈 수도 있습니다. 무게 $\varrho_\varepsilon$을 온도 분포로 보면, 퍼짐은 바깥으로 흐르는 양 $x\varrho_\varepsilon(x)$의 발산이 정합니다. 둥근 무게에서는 이 흐름이 어떤 함수의 그래디언트이고, 그 함수가 부호만 바꾼 $\Psi_\varepsilon$입니다.

## 증명

:::idea
$\operatorname{grad} \Psi_\varepsilon(x) = -\varrho_\varepsilon(x)x$라는 것이 핵심입니다. 이 벡터장의 발산을 셈하면 $\varrho_\varepsilon$을 $\varepsilon$으로 미분한 것이 나옵니다.
:::

:::hint
$\varrho_\varepsilon(x) = \varepsilon^{-n}b(\lVert x \rVert^2/\varepsilon^2)$을 $\varepsilon$으로 미분한 식과, $-\varrho_\varepsilon(x)x$의 발산을 나란히 적어 보세요.
:::

:::hint
(3)에서는 $x$를 고정하고 $\langle u, J_\Omega(\varrho_\varepsilon(x - \cdot)) \rangle$를 $\varepsilon$의 함수로 미분합니다. 시험함수로는 $y$에서의 값이 $\Psi_\varepsilon(x - y)$인 함수를 씁니다.
:::

:::proof
**이름.** [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (1)에 의해 $b$는 매끄럽고, $s < 1$이면 $b(s) > 0$, $s \ge 1$이면 $b(s) = 0$이다. $r^2 = \lVert x \rVert^2$, $\sigma = r^2/\varepsilon^2$으로 쓴다.

**1의 증명.** (i) $B(\sigma) = -\int_1^{\sigma} b$로 두면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $B' = -b$이고, $b$가 매끄러우므로 $B$도 매끄럽다. $\sigma \ge 1$이면 $b$가 $[1, \sigma]$에서 $0$이므로 $B(\sigma) = 0$이다. $B' \le 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $B$는 단조감소이고, $(-\infty, 1)$에서는 $B' < 0$이므로 그 항목의 (4)에 의해 순감소이다. 따라서 $\sigma < 1$이면 $\sigma < \sigma' < 1$인 $\sigma'$을 잡아 $B(\sigma) > B(\sigma') \ge B(1) = 0$을 얻는다. $\Psi_\varepsilon(x) = \frac12\varepsilon^{2-n}B(\lVert x \rVert^2/\varepsilon^2)$이고 $\lVert x \rVert^2$은 좌표의 다항식이므로 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (4)와 (8)의 (ii)에 의해 $\Psi_\varepsilon$은 매끄럽다. 부호는 $B$의 부호에서 나온다.

(ii) [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (6)에 의해
$$
\begin{aligned}
\partial_j\Psi_\varepsilon(x) &= \frac{\varepsilon^{2-n}}{2}\cdot\bigl(-b(\sigma)\bigr)\cdot\frac{2x_j}{\varepsilon^2} \\
&= -\varrho_\varepsilon(x)\,x_j
\end{aligned}
$$
이다. 같은 규칙으로 $\partial_j\varrho_\varepsilon(x) = 2\varepsilon^{-n-2}b'(\sigma)x_j$이므로 $x_j$로 한 번 더 미분하고 $j$에 대하여 더하면
$$
\begin{aligned}
&(\operatorname{lap} \Psi_\varepsilon)(x) \\
&\ = -n\varepsilon^{-n}b(\sigma) - 2\varepsilon^{-n-2}r^2b'(\sigma)
\end{aligned}
$$
이다. 한편 $x$를 고정하고 $f(t) = t^{-n}b(r^2t^{-2})$으로 두면 $f$는 $(0, \infty)$에서 두 번 연속미분가능하고([[derivative-rules|미분의 계산 규칙]]과 [[chain-rule|연쇄법칙]])
$$
\begin{aligned}
&f'(\varepsilon) = -n\varepsilon^{-n-1}b(\sigma) \\
&\qquad - 2r^2\varepsilon^{-n-3}b'(\sigma)
\end{aligned}
$$
이다. 두 식에서 $f'(\varepsilon) = \varepsilon^{-1}(\operatorname{lap} \Psi_\varepsilon)(x)$이다.

(iii) $f'$을 한 번 더 미분하고 $r^2 = \sigma\varepsilon^2$을 넣으면
$$
\begin{aligned}
&f''(\varepsilon) = \varepsilon^{-n-2}\bigl(n(n + 1)b(\sigma) \\
&\quad + (4n + 6)\sigma b'(\sigma) + 4\sigma^2b''(\sigma)\bigr)
\end{aligned}
$$
이다. 괄호 안은 $\sigma$의 연속함수이고 $\sigma > 1$이면 $b$, $b'$, $b''$이 모두 $0$이므로 $0$이다. 닫힌구간 $[0, 1]$에서는 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 그 절댓값이 어떤 실수 $L$ 이하이다. 따라서 $x$가 무엇이든 $[a, R]$의 모든 $\varepsilon$에서 $|f''(\varepsilon)| \le La^{-n-2}$이다. [[taylor-theorem|테일러 정리]]의 (4)를 $[a, R]$에서 차수 $1$로 쓰면 $|f(\eta) - f(\varepsilon) - f'(\varepsilon)(\eta - \varepsilon)| \le \frac12La^{-n-2}(\eta - \varepsilon)^2$이므로 $M = \frac12La^{-n-2}$으로 둔다.

**부분적분.** $w : \Omega \to \mathbb{R}$가 두 번 연속미분가능하고 $\varphi \in C_c^\infty(\Omega)$이면
$$
\int_\Omega w\operatorname{lap}\varphi = \int_\Omega \varphi\operatorname{lap} w
$$
임을 보인다. $\varphi$는 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하자. $\Omega$에서 $F = w\operatorname{grad}\varphi - \varphi\operatorname{grad} w$, $\mathbb{R}^n - K$에서 $F = 0$으로 정하면 겹치는 곳에서 두 값이 같으므로 $F$는 $\mathbb{R}^n$ 위의 연속미분가능한 벡터장이다. [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (8)의 (ii)에 의해 $\Omega$에서 $\operatorname{div} F = w\operatorname{lap}\varphi - \varphi\operatorname{lap} w$이고, $K$ 밖에서는 $0$이다. $K$는 유계이므로 $K$를 내부에 포함하는 비퇴화 닫힌 상자 $T$가 있다. $F$는 $T$의 경계에서 $0$이므로 [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (1)에 의해
$$
\int_T \operatorname{div} F = \int_{\partial i_T} {\operatorname{fl}_F} = 0
$$
이다([[boundary-of-a-cube|입방체의 경계]]의 (3)에 의해 $\partial i_T$의 상은 집합 $T$의 경계이다). $K \subseteq E$인 $E \in \mathcal{K}(\Omega)$를 잡자([[integral-on-an-open-set|열린집합 위의 적분]]의 (1)의 (ii)). $G = \operatorname{div} F$는 $K$ 밖에서 $0$이므로 $\chi_E G = G = \chi_T G$이고, 그 항목의 (5)의 (ii)를 $\Omega$와 $\mathbb{R}^n$에 쓰면
$$
\begin{aligned}
&\int_\Omega (w\operatorname{lap}\varphi - \varphi\operatorname{lap} w) = \int_E G \\
&\quad = \int_{\mathbb{R}^n} G = \int_T G = 0
\end{aligned}
$$
이다. $w\operatorname{lap}\varphi$와 $\varphi\operatorname{lap} w$도 연속이고 $K$ 밖에서 $0$이므로 절대적분가능하고, (4)의 (ii)에 의해 왼쪽은 두 적분의 차이다.

**2의 증명.** $C(x, R) \subseteq E$인 $E \in \mathcal{K}(\Omega)$를 하나 잡고 $|w|$가 $C(x, R)$에서 $\beta$ 이하라 하자. $0 < \varepsilon \le R$이면 $y$에서의 값이 $\varrho_\varepsilon(x - y)$, $\Psi_\varepsilon(x - y)$인 함수는 $C(x, \varepsilon)$ 밖에서 $0$이므로 $C_c^\infty(\Omega)$에 들고, 아래의 적분은 모두 정해진다.

$0 < a < R$라 하고 (iii)의 $M$을 잡자. $[a, R]$의 $\varepsilon$, $\eta$에 대하여, (iii)의 왼쪽은 $\lVert x \rVert > R$이면 $0$이므로 열린집합 위의 적분의 (4)의 (iii)과 (5)의 (ii)에 의해
$$
\begin{aligned}
&\Bigl|m(\eta) - m(\varepsilon) - \frac{\eta - \varepsilon}{\varepsilon} \\
&\qquad \cdot \int_\Omega w(y)(\operatorname{lap} \Psi_\varepsilon)(x - y)\,dy\Bigr| \\
&\quad \le \beta M\operatorname{vol}(E)(\eta - \varepsilon)^2
\end{aligned}
$$
이다. $\eta \ne \varepsilon$일 때 $|\eta - \varepsilon|$으로 나누고 $\eta \to \varepsilon$으로 보내면 $m$은 $\varepsilon$에서 미분가능하고
$$
m'(\varepsilon) = \frac{1}{\varepsilon}\int_\Omega w(y)(\operatorname{lap} \Psi_\varepsilon)(x - y)\,dy
$$
이다. $(0, R]$의 모든 $\varepsilon$은 어떤 $[a, R]$의 점이고 $a < \varepsilon$으로 잡을 수 있으므로 이것은 모든 $\varepsilon$에서 성립한다. $\varphi(y) = \Psi_\varepsilon(x - y)$로 두면 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)의 (ii)에 의해 $(\operatorname{lap} \varphi)(y) = (\operatorname{lap} \Psi_\varepsilon)(x - y)$이므로 위의 부분적분에서 첫 식을 얻는다.

극한을 보자. $0 < \varepsilon \le R$이면 $\int_\Omega \varrho_\varepsilon(x - y)\,dy = 1$이다. 적분하는 함수가 $C(x, \varepsilon) \subseteq \Omega$ 밖에서 $0$이므로 $\mathbb{R}^n$ 위의 적분으로 바꿀 수 있고, [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)에 의해 $\int_{\mathbb{R}^n} \varrho_\varepsilon = 1$과 같기 때문이다. 양수 $\tau$에 대하여 $w$의 연속에서 $\lVert y - x \rVert \le \delta$이면 $|w(y) - w(x)| \le \tau$인 양수 $\delta \le R$가 있다. $0 < \varepsilon \le \delta$이면 $\varrho_\varepsilon \ge 0$이므로
$$
\begin{aligned}
&|m(\varepsilon) - w(x)| \\
&\ = \Bigl|\int_\Omega (w(y) - w(x))\varrho_\varepsilon(x - y)\,dy\Bigr| \\
&\ \le \tau\int_\Omega \varrho_\varepsilon(x - y)\,dy = \tau
\end{aligned}
$$
이다.

**3의 증명.** $x \in \Omega$이고 $C(x, R) \subseteq \Omega$라 하자. $0 < \varepsilon \le R$에서 $k(\varepsilon) = \langle u, J_\Omega(\varrho_\varepsilon(x - \cdot)) \rangle$로 두자. $0 < a < R$이고 $\varepsilon$, $\eta \in [a, R]$이면 (1)의 (iii)의 왼쪽에 $x - y$를 넣은 $y$의 함수는 $C(x, R)$ 밖에서 $0$이고 크기가 $M(\eta - \varepsilon)^2$ 이하이므로, 2의 증명의 $E$에 대하여 $\mathcal{R}^2(\Omega)$에서의 노름이 $M(\eta - \varepsilon)^2\operatorname{vol}(E)^{1/2}$ 이하이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해, $\varphi_\varepsilon(y) = \Psi_\varepsilon(x - y)$로 쓰면
$$
\begin{aligned}
&\Bigl|k(\eta) - k(\varepsilon) \\
&\qquad - \frac{\eta - \varepsilon}{\varepsilon}\langle u, J_\Omega(\operatorname{lap} \varphi_\varepsilon) \rangle\Bigr| \\
&\ \le \lVert u \rVert\,M\operatorname{vol}(E)^{1/2}(\eta - \varepsilon)^2
\end{aligned}
$$
이다. $\varphi_\varepsilon \in C_c^\infty(\Omega)$이므로 가정에 의해 가운데의 내적은 $0$이다. 2의 증명에서처럼 $k$는 $(0, R]$에서 미분가능하고 $k' = 0$이며, 도함수와 증가·감소의 (1)에 의해 $k$는 상수함수이다.

그러므로 $x \in \Omega$마다, $C(x, \varepsilon) \subseteq \Omega$인 양수 $\varepsilon$에 대한 $\langle u, J_\Omega(\varrho_\varepsilon(x - \cdot)) \rangle$는 모두 같은 값이다(그런 두 $\varepsilon$ 가운데 큰 것을 $R$로 둔다). 이 값을 $h(x)$라 하면 (ii)가 성립한다.

$h$가 매끄러운 조화함수임을 보이자. [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (1)에 의해 $\Omega_{[\varepsilon]}$은 열린집합이고, 그 위에서 $h$는 매끄러운 함수 $u^{[\varepsilon]}$과 같으며
$$
\begin{aligned}
&(\operatorname{lap} h)(x) \\
&\ = \langle u, J_\Omega((\operatorname{lap} \varrho_\varepsilon)(x - \cdot)) \rangle
\end{aligned}
$$
이다. ℝⁿ 의 조화함수의 (3)의 (ii)에 의해 $y$에서의 값이 $(\operatorname{lap} \varrho_\varepsilon)(x - y)$인 함수는 $C_c^\infty(\Omega)$의 원소 $\varrho_\varepsilon(x - \cdot)$의 라플라시안이므로 가정에 의해 이 값은 $0$이다. $\Omega$의 모든 점은 어떤 $\Omega_{[\varepsilon]}$에 들고 매끄러움과 라플라시안은 점의 둘레만으로 정해지므로 $h$는 $\Omega$ 위의 매끄러운 조화함수이다.

$V$가 열린집합이고 $\overline{V}$가 $\Omega$의 콤팩트 부분집합이라 하자. 𝐋² 의 원소를 매끄럽게 하기의 (3)에 의해 충분히 작은 $\varepsilon$에서 $V \subseteq \Omega_{[\varepsilon]}$이고 $\varepsilon \to 0$일 때 $J_V(u^{[\varepsilon]}|_V) \to \operatorname{res}_V u$이다. 그런 $\varepsilon$에서 $u^{[\varepsilon]}|_V = h|_V$이므로 $\operatorname{res}_V u = J_V(h|_V)$이다.

$h \in \mathcal{R}^2(\Omega)$를 보이자. $h$는 연속이므로 상자마다 적분가능하다. $E \in \mathcal{K}(\Omega)$이면 $E \subseteq V$이고 $\overline{V}$가 $\Omega$의 콤팩트 부분집합인 열린집합 $V$가 있다($E$를 덮는 유한 개의 작은 공의 합집합). [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (1)에 의해
$$
\begin{aligned}
\int_E h^2 &\le \int_V h^2 = \lVert \operatorname{res}_V u \rVert^2 \\
&\le \lVert u \rVert^2
\end{aligned}
$$
이므로 $\int_\Omega h^2 \le \lVert u \rVert^2 < \infty$이다. 이제 $J_\Omega h$가 정해지고, 위의 $V$마다 $\operatorname{res}_V(u - J_\Omega h) = 0$이다. $\Omega$는 이런 $V$의 합집합이므로 그 항목의 (4)에 의해 $u = J_\Omega h$이다.

하나뿐임을 보자. 조화함수 $h_1 \in \mathcal{R}^2(\Omega)$도 $u = J_\Omega h_1$이면 $J_\Omega h = J_\Omega h_1$이고 두 함수가 연속이므로 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (2)에 의해 $h = h_1$이다.

(iii) 부분적분에 의해 $\langle J_\Omega h, J_\Omega(\operatorname{lap}\varphi) \rangle = \int_\Omega h\operatorname{lap}\varphi = \int_\Omega \varphi\operatorname{lap} h = 0$이다.

**4의 증명.** $C(x, R) \subseteq \Omega$이면 (2)에서 $w = h$로 둘 때 $m' = 0$이다. 따라서 $m$은 $(0, R]$에서 상수이고, $\varepsilon \to 0$일 때의 극한이 $h(x)$이므로 그 상수는 $h(x)$이다. 매끄러움을 보이자. $x \in \Omega$이고 $C(x, R) \subseteq \Omega$라 하고 $V$를 중심이 $x$이고 반지름이 $R$인 열린 공이라 하자. $h$는 콤팩트 집합 $C(x, R)$에서 유계이므로 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)에 의해 $h|_V \in \mathcal{R}^2(V)$이다. (3)의 (iii)에 의해 $J_V(h|_V)$는 $V$에서 (3)의 가정을 만족한다. (3)의 (i)을 $V$에 쓰면 $V$ 위의 매끄러운 함수 $h_1$이 있어 $J_V(h|_V) = J_Vh_1$이고, 두 함수가 연속이므로 $h|_V = h_1$이다. 매끄러움은 점마다의 성질이므로 $h$는 매끄럽다.

**5의 증명.** $\varphi \in C_c^\infty(\Omega)$이면 $\partial_j\varphi \in C_c^\infty(\Omega)$이므로 [[weak-derivative|약한 도함수]]의 정의에 의해
$$
\langle \mathsf{D}_ju, J_\Omega(\partial_j\varphi) \rangle = -\langle u, J_\Omega(\partial_j\partial_j\varphi) \rangle
$$
이다. $j$에 대하여 더하면 왼쪽은 (5)의 합이고 오른쪽은 $-\langle u, J_\Omega(\operatorname{lap}\varphi) \rangle$이다.
:::

## 예시와 반례

:::example[유계가 아닌 조화함수도 나온다]
$n = 2$이고 $\Omega = B(0, 1)$, $e_1 = (1, 0)$이라 하고 $h(x) = \ln\lVert x - e_1 \rVert$로 둡니다. [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에 의해 $h$는 $\Omega$ 위의 조화함수입니다. $\Omega$는 중심이 $e_1$이고 반지름이 $2$인 원판에 들고, 그 원판에서 $(\ln\rho)^2$의 적분은 $2\pi\int_0^2 \rho(\ln\rho)^2\,d\rho < \infty$이므로 $h \in \mathcal{R}^2(\Omega)$입니다. $u = J_\Omega h$는 (3)의 가정을 만족하지만 $h$는 $e_1$ 가까이에서 아래로 유계가 아닙니다. (3)의 $h$는 안쪽의 콤팩트 집합마다 유계일 뿐입니다.
:::

:::counterexample[한 점에서 어긋나는 로그]
$n = 2$, $\Omega = B(0, 1)$이고 $x \ne 0$에서 $\ell(x) = \ln\lVert x \rVert$로 둡니다. $\ell$은 $\Omega - \{0\}$ 위의 조화함수이고 $\mathcal{R}^2(\Omega - \{0\})$의 원소이므로 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (3)에 의해 $u = J_\Omega\ell \in \mathbf{L}^2(\Omega)$가 정해집니다. $u$가 (3)의 가정을 만족한다면 $u = J_\Omega h$인 $\Omega$ 위의 조화함수 $h$가 있고, 연속인 점에서 값이 같으므로 $\Omega - \{0\}$에서 $h = \ell$입니다. 그러나 $h$는 $0$의 둘레에서 유계이고 $\ell$은 그렇지 않습니다. 따라서 $0$을 포함하는 받침을 갖는 시험함수 가운데 $\langle u, J_\Omega(\operatorname{lap}\varphi) \rangle \ne 0$인 것이 있습니다. 한 점은 $\mathbf{L}^2$에서는 보이지 않지만 (3)의 가정에서는 보입니다.
:::

## 확인 질문

:::check[n = 1 이고 Ω = (0, 1) 이면 (3)은 무엇을 말하는가?]
$(0, 1)$ 위의 모든 매끄러운 시험함수 $\varphi$에서 $\langle u, J_\Omega(\varphi'') \rangle = 0$이면 $u$는 $t$에서의 값이 $\alpha + \beta t$인 함수가 준다는 말입니다($\alpha$, $\beta$는 실수). 한 변수에서 $\operatorname{lap}\varphi = \varphi''$이고, [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (4)에 의해 열린구간 위의 조화함수는 그런 함수뿐이기 때문입니다. $u$를 미분할 수 있다는 것을 미리 가정하지 않았습니다.
:::

:::check[(4)의 평균은 왜 공의 부피로 나누지 않는가?]
나누는 일이 $\varrho_\varepsilon$ 안에 들어 있습니다. $\int \varrho_\varepsilon = 1$이므로 상수함수 $h = c$에서 (4)의 오른쪽은 $c$입니다. 무게가 중심 둘레에서 크고 가장자리로 갈수록 작아지지만 방향에는 치우치지 않는 것이 (4)에서 쓰입니다.
:::
