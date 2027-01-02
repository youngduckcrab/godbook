---
title: 파수를 드러낸 어림
title_en: Wavenumber-Explicit Bounds
aliases: [파수에 따르는 어림, 렐리히–모라웨츠 항등식, 모라웨츠 곱수, wavenumber-explicit a priori bound, Rellich-Morawetz identity, Morawetz multiplier]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35B45", "35P15"]
level: grad
summary: 모든 방향의 빛이 가운데에서 벽까지 곧게 닿는 영역에서 벽이 소리를 흡수하면, 헬름홀츠 방정식의 매끄러운 해의 기울기와 파수를 곱한 값의 크기를 파수에 따르지 않는 상수로 누를 수 있다. 상수를 모두 적고, 벽이 흡수하지 않으면 이런 상수가 없음을 보인다.
requires: [interior-impedance-problem, interior-helmholtz-problem-and-resonance, helmholtz-equation-on-an-interval, bounded-domain-with-smooth-boundary, divergence-theorem-on-smooth-domains, complex-valued-integrals-over-open-sets, complex-l2-and-sobolev-spaces, dirichlet-eigenvalues-of-a-bounded-open-set, star-shaped-open-set-in-rn]
proof: full
sources:
  - ref: moiola-spence-acoustic-transmission
    loc: "Lemma 4.1, 식 (4.1)–(4.2), Lemma 4.2, 식 (4.4) (p.10; 증명의 끝은 p.11); Definition 2.1, Lemma 2.1 (p.4); Remark 4.2 (p.12)"
    checked: original
    note: "출처의 항등식은 매질의 두 상수와 곱수의 두 상수 α, β 를 포함하는 일반 꼴이고 차원이 2 이상이다. (1)은 매질의 상수가 1 이고 α = (n-1)/2, β = 0 인 경우이며 차원 1 도 포함한다. 출처의 적분 꼴은 립시츠 경계에서 더 넓은 함수에 대해 적혀 있다. Lemma 2.1 은 공에 대하여 별 모양이라는 것을 (2)의 가정과 같은 경계의 부등식으로 바꾼다. Remark 4.2 는 x 와 기울기의 곱을 곱하는 방법이 렐리히에게서 왔고, 거기에 함수 자신을 더하는 생각은 모라웨츠가 프리드릭스의 것이라 했다고 적는다."
  - ref: diwan-moiola-spence-coercive-formulations
    loc: "Definition 2.13 (p.7); Theorem 2.14, 식 (2.20) (p.8)"
    checked: original
    note: "별 모양인 립시츠 영역이나 매끄러운 영역에서 임피던스 문제의 해를 파수에 따르지 않는 상수로 누르는 정리를 적고, 파수에 대한 차수를 더 낮출 수 없다는 것도 함께 적으며 증명은 다른 문헌에 맡긴다. 뒤의 것은 (5)와 같은 발상이다. (2)는 경계가 매끄럽고 공에 대하여 별 모양이며 해가 경계까지 연속미분가능한 경우만 증명하고 상수를 적은 것이다. (2)의 상수, (3)–(5)의 증명은 이 사이트에서 썼다."
  - ref: zhu-burman-wu-cip-helmholtz
    loc: "2.1절 Lemma 2.1 식 (7) (p.4)"
    checked: original
    note: "구간의 왼쪽 끝이 0 이고 오른쪽 끝이 내보내는 문제에서 해의 노름이 k⁻¹ 과 f 의 노름의 곱 이하라고 적는다. (5)는 양 끝이 내보내는 문제에서 k⁻¹ 이라는 차수가 실제로 나타나는 f 를 준다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $k > 0$이다. 두 번 연속미분가능한 [[complex-valued-integrals-over-open-sets|복소수값 함수]] $u$에 대하여
$$
\mathcal{M}u(x) = \langle x, \operatorname{grad} u(x) \rangle + \frac{n - 1}{2}u(x)
$$
로 쓴다. $\operatorname{grad} u = \operatorname{grad}\operatorname{Re}u + i\operatorname{grad}\operatorname{Im}u$이고 $\langle x, \operatorname{grad} u \rangle = \sum_jx_j\partial_ju$, $\lVert \operatorname{grad} u \rVert^2 = \sum_j|\partial_ju|^2$이다.

(2)–(4)에서 $\Omega \subset \mathbb{R}^n$은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]], $\nu$는 바깥쪽 단위법벡터이다. $C^2(\Omega) \cap C^1(\overline{\Omega})$의 뜻은 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 것을 실수부와 허수부에 쓴 것이다. $R > 0$은 $\overline{\Omega}$의 모든 점에서 $\lVert x \rVert \le R$인 수이다.

다음이 성립한다.

1. (**렐리히–모라웨츠 항등식**) $D \subseteq \mathbb{R}^n$이 열린집합이고 $u : D \to \mathbb{C}$가 두 번 연속미분가능하면 $D$에서
   $$
   \begin{aligned}
   &2\operatorname{Re}\bigl(\overline{\mathcal{M}u}\,(\operatorname{lap} u + k^2u)\bigr) \\
   &= \operatorname{div}\Bigl(2\operatorname{Re}\bigl(\overline{\mathcal{M}u}\operatorname{grad} u\bigr) \\
   &\qquad\quad + \bigl(k^2|u|^2 - \lVert \operatorname{grad} u \rVert^2\bigr)x\Bigr) \\
   &\quad - \lVert \operatorname{grad} u \rVert^2 - k^2|u|^2
   \end{aligned}
   $$
   이다.
2. (**흡수하는 벽**) 양의 실수 $\gamma$가 있어 $\partial\Omega$의 모든 점에서 $\langle x, \nu(x) \rangle \ge \gamma$라 하자. $u \in C^2(\Omega) \cap C^1(\overline{\Omega})$이고 $f = -\operatorname{lap} u - k^2u$가 $\mathcal{R}^2(\Omega; \mathbb{C})$([[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]])의 원소이며 $\partial\Omega$에서 $g = \partial_\nu u - iku$라 하자. 그러면
   $$
   \begin{aligned}
   &\int_\Omega\bigl(\lVert \operatorname{grad} u \rVert^2 + k^2|u|^2\bigr) \\
   &\quad \le C_1^2\int_\Omega|f|^2 + C_2\int_{\partial\Omega}|g|^2\,d\sigma
   \end{aligned}
   $$
   이다. 여기서
   $$
   \begin{aligned}
   C_1 &= 8R + \frac{4R^2}{\gamma} + \frac{4(n - 1)}{k}, \\
   C_2 &= 10R + \frac{8R^2}{\gamma} + \frac{5(n - 1)}{k}
   \end{aligned}
   $$
   이다. 따라서 $k_0 > 0$이면 $k \ge k_0$인 모든 $k$에서 $R$, $\gamma$, $n$, $k_0$만으로 정해지는 같은 상수를 쓸 수 있다.
3. (**디리클레 고유함수의 항등식**) $\lambda > 0$이고 실숫값인 $e \in C^2(\Omega) \cap C^1(\overline{\Omega})$가 $\Omega$에서 $-\operatorname{lap} e = \lambda e$, $\partial\Omega$에서 $e = 0$을 만족하면
   $$
   2\lambda\int_\Omega e^2 = \int_{\partial\Omega}\langle x, \nu \rangle(\partial_\nu e)^2\,d\sigma
   $$
   이다. 따라서 $\int_{\partial\Omega}(\partial_\nu e)^2\,d\sigma \ge \frac{2\lambda}{R}\int_\Omega e^2$이고, (2)의 $\gamma$가 있으면 $\int_{\partial\Omega}(\partial_\nu e)^2\,d\sigma \le \frac{2\lambda}{\gamma}\int_\Omega e^2$이다.
4. (**흡수하지 않는 벽에는 이런 상수가 없다**) $k_0 > 0$이라 하자. [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]]이 아닌 $k^2$을 주는 모든 $k \ge k_0$과 모든 $f \in \mathbf{L}^2(\Omega; \mathbb{C})$에서 [[interior-helmholtz-problem-and-resonance|유계 영역의 헬름홀츠 방정식과 공명]]의 약한 해 $u$가 $\lVert \mathsf{D}u \rVert^2 + k^2\lVert u \rVert^2 \le C\lVert f \rVert^2$을 만족하는 실수 $C$는 없다.
5. (**파수의 차수**) $n = 1$, $\Omega = (0, 1)$이고 $f(x) = e^{ikx}$라 하자. $u'(0) = -iku(0)$, $u'(1) = iku(1)$인 $-u'' - k^2u = f$의 해는
   $$
   \Bigl|k\lVert u \rVert - \frac{1}{2\sqrt3}\Bigr| \le \frac{1}{2k}
   $$
   을 만족하고 $\lVert f \rVert = 1$이다. 곧 $k$가 커져도 $k\lVert u \rVert$는 $0$으로 가지 않는다.
:::

:::english
Let $n$ be a natural number and $k > 0$. For a twice continuously differentiable complex-valued $u$ write $\mathcal{M}u(x) = \langle x, \operatorname{grad} u(x) \rangle + \frac{n-1}{2}u(x)$, where $\operatorname{grad} u$ is taken on real and imaginary parts and $\lVert \operatorname{grad} u \rVert^2 = \sum_j|\partial_ju|^2$.

In (2)–(4), $\Omega \subset \mathbb{R}^n$ is a bounded open set with smooth boundary and outward unit normal $\nu$, and $R > 0$ satisfies $\lVert x \rVert \le R$ on $\overline{\Omega}$.

1. (**Rellich–Morawetz identity**) If $D \subseteq \mathbb{R}^n$ is open and $u : D \to \mathbb{C}$ is twice continuously differentiable, then in $D$ we have $2\operatorname{Re}(\overline{\mathcal{M}u}(\operatorname{lap} u + k^2u)) = \operatorname{div}\bigl(2\operatorname{Re}(\overline{\mathcal{M}u}\operatorname{grad} u) + (k^2|u|^2 - \lVert \operatorname{grad} u \rVert^2)x\bigr) - \lVert \operatorname{grad} u \rVert^2 - k^2|u|^2$.
2. (**Absorbing wall**) Suppose $\langle x, \nu(x) \rangle \ge \gamma > 0$ on $\partial\Omega$. Let $u \in C^2(\Omega) \cap C^1(\overline{\Omega})$ with $f = -\operatorname{lap} u - k^2u$ in $\mathcal{R}^2(\Omega; \mathbb{C})$, and $g = \partial_\nu u - iku$ on $\partial\Omega$. Then $\int_\Omega(\lVert \operatorname{grad} u \rVert^2 + k^2|u|^2) \le C_1^2\int_\Omega|f|^2 + C_2\int_{\partial\Omega}|g|^2\,d\sigma$ with $C_1 = 8R + 4R^2/\gamma + 4(n-1)/k$ and $C_2 = 10R + 8R^2/\gamma + 5(n-1)/k$. So for $k \ge k_0 > 0$ the constants can be chosen depending only on $R$, $\gamma$, $n$, $k_0$.
3. (**Identity for Dirichlet eigenfunctions**) If $\lambda > 0$ and the real-valued $e \in C^2(\Omega) \cap C^1(\overline{\Omega})$ satisfies $-\operatorname{lap} e = \lambda e$ in $\Omega$ and $e = 0$ on $\partial\Omega$, then $2\lambda\int_\Omega e^2 = \int_{\partial\Omega}\langle x, \nu \rangle(\partial_\nu e)^2\,d\sigma$. Hence $\int_{\partial\Omega}(\partial_\nu e)^2\,d\sigma \ge \frac{2\lambda}{R}\int_\Omega e^2$, and with $\gamma$ as in (2), $\int_{\partial\Omega}(\partial_\nu e)^2\,d\sigma \le \frac{2\lambda}{\gamma}\int_\Omega e^2$.
4. (**No such constant for a wall without absorption**) Let $k_0 > 0$. There is no real $C$ such that $\lVert \mathsf{D}u \rVert^2 + k^2\lVert u \rVert^2 \le C\lVert f \rVert^2$ for all $k \ge k_0$ with $k^2$ not a Dirichlet eigenvalue, all $f \in \mathbf{L}^2(\Omega; \mathbb{C})$, and the weak solution $u$ with zero boundary values.
5. (**The power of the wavenumber**) Let $n = 1$, $\Omega = (0, 1)$ and $f(x) = e^{ikx}$. The solution of $-u'' - k^2u = f$ with $u'(0) = -iku(0)$, $u'(1) = iku(1)$ satisfies $|k\lVert u \rVert - \frac{1}{2\sqrt3}| \le \frac{1}{2k}$, while $\lVert f \rVert = 1$. So $k\lVert u \rVert$ does not tend to $0$ as $k$ grows.
:::

## 직관

파수가 커지면 해는 잘게 떨립니다. 그래서 기울기가 $ku$만큼 큰 것은 당연합니다. 걱정되는 것은 그 이상으로 커지는 일입니다. 방 안의 어딘가에 소리가 갇혀 맴돌면 떨림이 쌓입니다. 흡수하는 벽이 있어도 소리가 벽에 잘 닿지 않는 모양의 방이라면 오래 맴돌 수 있습니다.

$\langle x, \nu \rangle \ge \gamma > 0$은 원점에서 벽을 향해 곧게 나아가는 소리가 어느 벽에서나 바깥으로 부딪힌다는 조건입니다. 공이나 볼록한 방에서 원점을 안쪽에 잡으면 성립합니다. 이런 방에서는 길이가 $2R$쯤 되는 길을 가는 동안 소리가 벽에 닿고 그때마다 에너지가 빠져나갑니다. 그래서 안에 남는 소리의 크기가 방의 크기만으로 눌리고 파수는 나타나지 않습니다.

계산의 요령은 방정식에 $u$가 아니라 $\langle x, \operatorname{grad} u \rangle$를 곱하는 것입니다. $u$를 곱하면 $\lVert \operatorname{grad} u \rVert^2 - k^2|u|^2$처럼 부호가 섞인 것이 나옵니다. 영역을 조금 늘이는 방향으로 해를 바꾸어 보는 것에 해당하는 $\langle x, \operatorname{grad} u \rangle$를 곱하면 두 항의 부호가 같아집니다. 나머지는 모두 벽 위의 적분이고, 벽에서는 흡수의 등식이 $u$의 크기를 알려 줍니다.

(2)는 해가 벽까지 연속미분가능하다고 가정하고 크기를 어림한 것입니다. [[interior-impedance-problem|임피던스 경계 조건의 문제]]의 약한 해가 언제 그만큼 매끄러운지는 이 강의에서 증명하지 않습니다.

## 증명

:::idea
(1)은 오른쪽을 펼쳐 확인한다. (1)을 적분하면 원하는 양이 벽 위의 적분과 $f$의 적분으로 적힌다. 벽에서 기울기를 법선 방향과 접하는 방향으로 나누고, 접하는 방향의 제곱은 $\gamma$를 써서 없앤다. 벽에서 $u$의 크기는 허수부의 등식이 준다.
:::

:::hint[1]
(1)에서 $\operatorname{Re}\bigl(\overline{\langle x, \operatorname{grad} u \rangle}\operatorname{lap} u\bigr)$와 $\operatorname{div}\bigl(\lVert \operatorname{grad} u \rVert^2x\bigr)$를 따로 펼쳐 보라.
:::

:::hint[2]
(3)에서 $e$가 벽에서 $0$이면 벽에서 $\operatorname{grad} e$는 어느 방향인가?
:::

:::proof
**1의 증명.** $\alpha = \frac{n-1}{2}$, $P = \langle x, \operatorname{grad} u \rangle$, $S = \lVert \operatorname{grad} u \rVert^2$으로 쓴다. $\partial_jP = \partial_ju + \sum_lx_l\partial_l\partial_ju$이므로
$$
\begin{aligned}
&2\operatorname{Re}\sum_j\overline{\partial_jP}\,\partial_ju \\
&= 2S + \sum_lx_l\partial_lS \\
&= 2S + \langle x, \operatorname{grad} S \rangle
\end{aligned}
$$
이다. 그러므로
$$
\begin{aligned}
&\operatorname{div}\bigl(2\operatorname{Re}(\overline{P}\operatorname{grad} u)\bigr) \\
&= 2\operatorname{Re}(\overline{P}\operatorname{lap} u) + 2S + \langle x, \operatorname{grad} S \rangle
\end{aligned}
$$
이고, $\operatorname{div}(Sx) = nS + \langle x, \operatorname{grad} S \rangle$, $\operatorname{div}(2\operatorname{Re}(\alpha\overline{u}\operatorname{grad} u)) = 2\alpha\operatorname{Re}(\overline{u}\operatorname{lap} u) + 2\alpha S$이다. 또 $\operatorname{div}(k^2|u|^2x) = nk^2|u|^2 + 2k^2\operatorname{Re}(\overline{P}u)$이다. 네 식을 모으면 오른쪽의 발산은
$$
\begin{aligned}
&2\operatorname{Re}\bigl((\overline{P} + \alpha\overline{u})\operatorname{lap} u\bigr) + 2k^2\operatorname{Re}(\overline{P}u) \\
&\quad + (2 + 2\alpha - n)S + nk^2|u|^2
\end{aligned}
$$
이다. $2\alpha = n - 1$이므로 $2 + 2\alpha - n = 1$이고, $2k^2\operatorname{Re}(\overline{P}u) = 2\operatorname{Re}(\overline{\mathcal{M}u}\,k^2u) - 2\alpha k^2|u|^2$이며 $n - 2\alpha = 1$이다. 따라서 발산은 왼쪽에 $S + k^2|u|^2$을 더한 것이다.

**2의 증명.** $N^2 = \int_\Omega(\lVert \operatorname{grad} u \rVert^2 + k^2|u|^2)$, $N \ge 0$으로 쓰고 $\lVert \cdot \rVert$를 $\Omega$ 위의, $\lVert \cdot \rVert_\partial$를 $\partial\Omega$ 위의 제곱적분의 노름이라 하자.

(벽에서의 $u$) $J_\Omega u$는 [[interior-impedance-problem|임피던스 경계 조건의 문제]]의 (2)에 의해 $\beta = 1$이고 자료가 $f$, $g$인 약한 해이다. 그 (3)에 의해 $k\lVert u \rVert_\partial^2 \le \lVert f \rVert\,\lVert u \rVert + \lVert g \rVert_\partial\lVert u \rVert_\partial$이다. $k$를 곱하고 $k\lVert g \rVert_\partial\lVert u \rVert_\partial \le \frac12\lVert g \rVert_\partial^2 + \frac12k^2\lVert u \rVert_\partial^2$을 쓰면
$$
\begin{aligned}
k^2\lVert u \rVert_\partial^2 &\le 2k\lVert f \rVert\,\lVert u \rVert + \lVert g \rVert_\partial^2 \\
&\le 2\lVert f \rVert N + \lVert g \rVert_\partial^2 \qquad (\mathrm{a})
\end{aligned}
$$
이다.

(적분한 항등식) (1)의 괄호 안의 벡터장을 $Z$라 하자. $Z$는 $\overline{\Omega}$에서 연속이고 $\Omega$에서 연속미분가능하다. $\operatorname{lap} u + k^2u = -f$이므로 (1)에서 $\operatorname{div} Z = \lVert \operatorname{grad} u \rVert^2 + k^2|u|^2 - 2\operatorname{Re}(\overline{\mathcal{M}u}f)$이고, $\mathcal{M}u$는 유계이며 $f$는 유계인 $\Omega$에서 절대적분가능하므로 $\operatorname{div} Z$도 절대적분가능하다. 매끄러운 영역의 발산 정리와 그린 항등식의 (1)에 의해
$$
\begin{aligned}
N^2 &= \int_{\partial\Omega}\langle Z, \nu \rangle\,d\sigma \\
&\quad + 2\operatorname{Re}\int_\Omega\overline{\mathcal{M}u}\,f \qquad (\mathrm{b})
\end{aligned}
$$
이다. $|\mathcal{M}u| \le R\lVert \operatorname{grad} u \rVert + \frac{n-1}{2k}k|u|$이므로 둘째 항은 $2\bigl(R + \frac{n-1}{2k}\bigr)\lVert f \rVert N$ 이하이다.

(벽의 항) $\partial\Omega$의 점에서 $w = \partial_\nu u$, $\operatorname{grad} u = w\nu + \tau$로 쓰면 $\sum_j\tau_j\nu_j = 0$이고 $\lVert \operatorname{grad} u \rVert^2 = |w|^2 + \lVert \tau \rVert^2$이다. $q = \langle x, \nu \rangle$라 하면 $\langle x, \operatorname{grad} u \rangle = qw + \langle x, \tau \rangle$이므로
$$
\begin{aligned}
\langle Z, \nu \rangle &= 2\operatorname{Re}(\overline{\mathcal{M}u}\,w) \\
&\quad + q\bigl(k^2|u|^2 - |w|^2 - \lVert \tau \rVert^2\bigr) \\
&= q|w|^2 - q\lVert \tau \rVert^2 \\
&\quad + 2\operatorname{Re}\bigl(\overline{\langle x, \tau \rangle}w\bigr) \\
&\quad + (n - 1)\operatorname{Re}(\overline{u}w) + qk^2|u|^2
\end{aligned}
$$
이다. $\gamma \le q \le R$이고 $2R\lVert \tau \rVert\,|w| \le \gamma\lVert \tau \rVert^2 + \frac{R^2}{\gamma}|w|^2$이므로
$$
\begin{aligned}
\langle Z, \nu \rangle &\le \Bigl(R + \frac{R^2}{\gamma}\Bigr)|w|^2 \\
&\quad + (n - 1)|u||w| + Rk^2|u|^2
\end{aligned}
$$
이다. $w = iku + g$이므로 $|w|^2 \le 2k^2|u|^2 + 2|g|^2$이고
$$
\begin{aligned}
|u||w| &\le \frac{1}{2k}\bigl(k^2|u|^2 + |w|^2\bigr) \\
&\le \frac{1}{2k}\bigl(3k^2|u|^2 + 2|g|^2\bigr)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
A &= 3R + \frac{2R^2}{\gamma} + \frac{3(n - 1)}{2k}, \\
B &= 2R + \frac{2R^2}{\gamma} + \frac{n - 1}{k}
\end{aligned}
$$
로 두면 $\langle Z, \nu \rangle \le Ak^2|u|^2 + B|g|^2$이다. 적분하고 (a)를 쓰면
$$
\begin{aligned}
&\int_{\partial\Omega}\langle Z, \nu \rangle\,d\sigma \\
&\quad \le 2A\lVert f \rVert N + (A + B)\lVert g \rVert_\partial^2
\end{aligned}
$$
이다.

(모으기) (b)에 넣으면 $E = A + R + \frac{n-1}{2k}$에 대하여
$$
\begin{aligned}
N^2 &\le 2E\lVert f \rVert N + (A + B)\lVert g \rVert_\partial^2 \\
&\le \frac12N^2 + 2E^2\lVert f \rVert^2 \\
&\quad + (A + B)\lVert g \rVert_\partial^2
\end{aligned}
$$
이므로 $N^2 \le (2E)^2\lVert f \rVert^2 + 2(A + B)\lVert g \rVert_\partial^2$이다. $2E = 8R + \frac{4R^2}{\gamma} + \frac{4(n-1)}{k} = C_1$이고 $2(A + B) = 10R + \frac{8R^2}{\gamma} + \frac{5(n-1)}{k} = C_2$이다. $k \ge k_0$이면 두 상수의 $k$를 $k_0$으로 바꾼 것이 더 크거나 같다.

**3의 증명.** (1)을 $u = e$, $k^2 = \lambda$로 쓰면 왼쪽이 $0$이므로 $\operatorname{div} Z = \lVert \operatorname{grad} e \rVert^2 + \lambda e^2 \ge 0$이다. 발산 정리에 의해
$$
\begin{aligned}
&\int_\Omega\bigl(\lVert \operatorname{grad} e \rVert^2 + \lambda e^2\bigr) \\
&\quad = \int_{\partial\Omega}\langle Z, \nu \rangle\,d\sigma
\end{aligned}
$$
이다. 그린의 첫째 항등식에서 $v = u = e$로 두면 $\int_\Omega\lVert \operatorname{grad} e \rVert^2 = \lambda\int_\Omega e^2$이므로 왼쪽은 $2\lambda\int_\Omega e^2$이다. 벽에서 $e = 0$이면 벽에 접하는 방향의 도함수가 $0$이므로 $\operatorname{grad} e = (\partial_\nu e)\nu$이고, (2)의 $\langle Z, \nu \rangle$의 식에서 $\tau = 0$, $u = 0$으로 두면 $\langle Z, \nu \rangle = \langle x, \nu \rangle(\partial_\nu e)^2$이다. $\langle x, \nu \rangle \le R$과 $\langle x, \nu \rangle \ge \gamma$에서 두 부등식이 나온다.

접하는 방향에 대한 말은 다음과 같이 확인한다. $p \in \partial\Omega$이고 $s$는 $\nu(p)$에 수직인 단위벡터라 하자. 벽은 $p$의 근처에서 매끄러운 그래프이므로 $\rho(0) = p$, $\rho'(0) = s$인 벽 위의 매끄러운 곡선 $\rho$가 $0$의 근처에서 있다. $t$가 작고 $\delta > 0$이 작으면 $\rho(t) - \delta\nu(p)$는 $\Omega$의 점이고
$$
\begin{aligned}
&e(\rho(t) - \delta\nu(p)) - e(p - \delta\nu(p)) \\
&= \int_0^t\langle \operatorname{grad} e(\rho(y) - \delta\nu(p)), \rho'(y) \rangle\,dy
\end{aligned}
$$
이다. $e$와 $\operatorname{grad} e$는 $\overline{\Omega}$에서 고르게 연속이므로 $\delta \to 0$으로 보내면 왼쪽은 $e(\rho(t)) - e(p) = 0$이고 오른쪽은 $\delta = 0$을 넣은 적분이다. $t = 0$에서 미분하면 $\langle \operatorname{grad} e(p), s \rangle = 0$이다.

**4의 증명.** $\lambda_j > k_0^2$인 디리클레 고윳값과 노름이 $1$인 실수의 고유벡터 $e_j$를 잡는다. $k^2$이 $\lambda_j$에 가깝지만 고윳값이 아니면 $f = e_j$에 대한 약한 해는 $(\lambda_j - k^2)^{-1}e_j$이고
$$
\lVert \mathsf{D}u \rVert^2 + k^2\lVert u \rVert^2 = \frac{\lambda_j + k^2}{(\lambda_j - k^2)^2}
$$
이다. $k^2 \to \lambda_j$이면 이것은 한없이 커지고 $\lVert f \rVert = 1$이다. 고윳값은 유계인 범위에 유한 개이므로 이런 $k$를 $\lambda_j$에 얼마든지 가까이 잡을 수 있다.

**5의 증명.** [[helmholtz-equation-on-an-interval|구간의 헬름홀츠 방정식]]의 (3)에 의해
$$
\begin{aligned}
&u(x) = \frac{i}{2k}\Bigl(\int_0^x e^{ik(x-y)}e^{iky}\,dy \\
&\qquad + \int_x^1 e^{ik(y-x)}e^{iky}\,dy\Bigr) \\
&= \frac{i}{2k}\Bigl(xe^{ikx} \\
&\qquad + e^{-ikx}\,\frac{e^{2ik} - e^{2ikx}}{2ik}\Bigr)
\end{aligned}
$$
이다. 괄호의 둘째 항의 절댓값은 $\frac1k$ 이하이고 첫 항의 노름은 $\bigl(\int_0^1x^2\,dx\bigr)^{1/2} = \frac{1}{\sqrt3}$이므로 삼각부등식에서 나온다.
:::

## 예시와 반례

:::example[공에서 상수 계산하기]
$\Omega = B(0, 1) \subset \mathbb{R}^3$이면 벽에서 $\langle x, \nu \rangle = 1$이므로 $R = \gamma = 1$입니다. $k \ge 1$이면 $C_1 \le 8 + 4 + 8 = 20$이고 $C_2 \le 10 + 8 + 10 = 28$입니다. $g = 0$이면 $k\lVert u \rVert \le 20\lVert f \rVert$입니다. 상수는 크지만 $k$가 백이든 만이든 같은 수를 쓸 수 있습니다. 더 작은 상수를 얻는 것은 이 항목의 목표가 아닙니다.
:::

:::example[원판에서 (3)을 확인하기]
$\Omega = B(0, 1) \subset \mathbb{R}^2$이고 $e(x) = \operatorname{J}_0(jr)$, $j = j_{0,1}$이라 합니다. $\int_\Omega e^2 = \pi\operatorname{J}_1(j)^2$이고 벽에서 $\partial_\nu e = -j\operatorname{J}_1(j)$입니다. 왼쪽은 $2j^2\pi\operatorname{J}_1(j)^2$, 오른쪽은 $2\pi \cdot j^2\operatorname{J}_1(j)^2$으로 같습니다. 북이 높은 음으로 떨수록 테에서 기울기가 커진다는 것을 이 등식이 정확히 잽니다.
:::

:::counterexample[디리클레 벽에서 비율이 커지는 모습]
$\Omega = (0, 1)$, $k = 10$이라 합니다. 가장 가까운 디리클레 고윳값은 $9\pi^2 \approx 88.83$이고 $f = \sqrt2\sin 3\pi x$이면 $\lVert \mathsf{D}u \rVert^2 + k^2\lVert u \rVert^2 = \frac{88.83 + 100}{(88.83 - 100)^2} \approx 1.51$입니다. $k = 9.42$로 바꾸면 $k^2 = 88.7364$이고 같은 $f$에서 이 값은 약 $2.2 \times 10^4$입니다. 파수를 조금 바꾸었을 뿐인데 만 배가 넘게 커졌으므로, 파수에 따르지 않는 상수는 있을 수 없습니다.
:::

:::counterexample[u 만 곱해서는 얻을 수 없다]
방정식에 $\overline{u}$를 곱해 적분하고 실수부를 보면 $\int_\Omega\lVert \operatorname{grad} u \rVert^2 - k^2\int_\Omega|u|^2$을 얻습니다. $u(x) = e^{ikx_1}$에서는 두 항이 꼭 같아서 이 수가 $0$입니다. 그러므로 이 등식은 두 항의 차를 알려 줄 뿐 크기를 알려 주지 못합니다. (1)에서는 같은 $u$에 대하여 $\lVert \operatorname{grad} u \rVert^2 + k^2|u|^2 = 2k^2$이 나타납니다.
:::

## 확인 질문

:::check[원점이 영역 안의 다른 곳에 있으면 어떻게 하는가?]
방정식과 벽의 조건은 평행이동해도 그대로이므로, $\langle x - x_0, \nu(x) \rangle \ge \gamma > 0$인 점 $x_0$이 있으면 $x_0$을 원점으로 옮겨 쓰면 됩니다. 이런 점이 있는 영역은 $x_0$에 대하여 [[star-shaped-open-set-in-rn|별 모양]]이고, $x_0$을 조금 옮겨도 그렇습니다. 모서리를 둥글린 L 자 모양의 방에서도 두 팔이 만나는 곳에 이런 점이 있을 수 있지만, 팔이 긴 디귿자 모양의 방에는 한 점에서 모든 벽이 곧게 보이는 곳이 없습니다.
:::

:::check[차원이 1 이면 상수에서 무엇이 달라지는가?]
$n = 1$이면 $n - 1 = 0$이므로 $C_1$과 $C_2$에 $k$가 나타나지 않습니다. 접하는 방향도 없습니다. 그래서 $k$가 $0$에 가까워도 같은 상수를 씁니다. 차원이 $2$ 이상이면 증명이 주는 상수는 $k$가 $0$으로 갈 때 커지므로 $k \ge k_0$이라는 조건을 붙였습니다.
:::
