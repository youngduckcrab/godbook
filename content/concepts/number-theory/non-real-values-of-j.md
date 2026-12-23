---
title: j 의 실수가 아닌 값
title_en: Non-Real Values of j
aliases: [𝗃 가 실수가 아닌 값을 갖는 점, non-real values of the j-function]
kind: theorem
field: number-theory
msc: ["11F03"]
level: undergrad
proof: full
summary: "실수가 아닌 복소수 c 마다 𝗃(z) = c 인 점 z 가 기본 영역 안에 정확히 하나 있고, 그 점은 기본 영역의 안쪽에 있으며 𝗃 의 도함수가 0 이 아니다. c 를 조금 움직일 때 해의 개수가 바뀌지 않는다는 것을 루셰 정리로, 절댓값이 큰 c 에서 해가 하나라는 것을 q 의 멱급수로 보인다."
requires: [sum-over-a-finite-set, complex-triangle-inequality, complex-plane-as-metric-space, open-set-in-metric-space, compact-subsets-of-complex-plane, connected-space, zero-derivative-on-a-region, complex-derivative, complex-derivative-rules, complex-power-series-is-holomorphic, zeros-of-holomorphic-functions, identity-theorem, number-of-zeros-in-a-disk, rouche-theorem, open-mapping-theorem, natural-logarithm, upper-half-plane, modular-group-is-a-free-product, moebius-action-on-upper-half-plane, fundamental-domain-of-sl2z, equivalent-points-in-fundamental-domain, q-expansion, products-of-modular-forms, zeros-of-modular-forms-along-orbits, q-expansion-of-eisenstein-series, modular-discriminant, discriminant-is-a-cusp-form, j-function, derivative-of-complex-exponential, maximum-of-finite-set]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.2절 Basic Results, Theorem 3.5, p.11; 3.9절, Exercise 3.32 의 1, p.27"
    checked: original
    note: "Exercise 3.32 의 1 은 Theorem 3.5 를 무게 0 인 함수로 넓혀 𝗃 의 차수를 셈하게 한다. 그 길로도 이 정리의 결론을 얻을 수 있다. 이 항목의 증명은 그 정리를 쓰지 않고, 해의 개수가 c 에 따라 바뀌지 않는다는 것을 직접 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 군 $SL_2(\mathbb{Z})$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 그 작용 $\gamma \cdot z$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]], 기본 영역 $\mathbf{F}$는 [[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]], $SL_2(\mathbb{Z})$-동치와 자연수 $e_z$는 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]], 함수 $\mathsf{j}$는 [[j-function|j-함수]]의 것이다. 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 열린집합은 [[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 $(\mathbb{C}, d)$에서의 것이다. "실수가 아닌 복소수"는 허수부가 $0$이 아닌 복소수이다.

$$
\begin{aligned}
\mathbf{F}^{\circ} = \Bigl\{z \in \mathfrak{H} : {}&|\operatorname{Re} z| < \frac{1}{2}, \\
&|z| > 1\Bigr\}
\end{aligned}
$$
로 쓰고 $\mathbf{F}$의 **안쪽**이라 한다. $\mathbf{F}^{\circ} \subseteq \mathbf{F}$이다.

1. $\mathbf{F}^{\circ}$는 열린집합이다.
2. (해가 하나) $c$가 실수가 아닌 복소수이면, $\mathsf{j}(z) = c$인 $z \in \mathbf{F}$가 정확히 하나 있다. 그 점 $z$는 $\mathbf{F}^{\circ}$의 원소이고 $\mathsf{j}'(z) \ne 0$이다.
3. ($\mathfrak{H}$ 전체에서) $z \in \mathfrak{H}$이고 $\mathsf{j}(z)$가 실수가 아니면 $\mathsf{j}'(z) \ne 0$이고 $e_z = 1$이다. 또 $w \in \mathfrak{H}$이고 $\mathsf{j}(w) = \mathsf{j}(z)$이면 $w$와 $z$는 $SL_2(\mathbb{Z})$-동치이다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the group $SL_2(\mathbb{Z})$, its action $\gamma \cdot z$, the fundamental domain $\mathbf{F}$, $SL_2(\mathbb{Z})$-equivalence with the natural number $e_z$, and the function $\mathsf{j}$ are those of the entries on the upper half-plane, on the modular group as a free product, on the action of $SL_2(\mathbb{Z})$ on the upper half-plane, on the fundamental domain, on equivalent points in the fundamental domain, and on the $\mathsf{j}$-function. Holomorphic functions and derivatives are those of the entry on the complex derivative, and open sets are open sets of $(\mathbb{C}, d)$. A "non-real complex number" is a complex number whose imaginary part is not $0$.

We write
$$
\begin{aligned}
\mathbf{F}^{\circ} = \Bigl\{z \in \mathfrak{H} : {}&|\operatorname{Re} z| < \frac{1}{2}, \\
&|z| > 1\Bigr\}
\end{aligned}
$$
and call it the **inner part** of $\mathbf{F}$. We have $\mathbf{F}^{\circ} \subseteq \mathbf{F}$.

1. $\mathbf{F}^{\circ}$ is an open set.
2. (Exactly one solution) If $c$ is a non-real complex number, there is exactly one $z \in \mathbf{F}$ with $\mathsf{j}(z) = c$. This point $z$ belongs to $\mathbf{F}^{\circ}$, and $\mathsf{j}'(z) \ne 0$.
3. (On all of $\mathfrak{H}$) If $z \in \mathfrak{H}$ and $\mathsf{j}(z)$ is not real, then $\mathsf{j}'(z) \ne 0$ and $e_z = 1$. If moreover $w \in \mathfrak{H}$ and $\mathsf{j}(w) = \mathsf{j}(z)$, then $w$ and $z$ are $SL_2(\mathbb{Z})$-equivalent.
:::

## 직관

$c$를 움직이며 방정식 $\mathsf{j}(z) = c$의 해를 $\mathbf{F}$ 안에서 지켜본다고 합시다. 해는 $c$를 따라 조금씩 움직입니다. 개수가 바뀌려면 해가 $\mathbf{F}$의 경계를 넘나들거나 위로 끝없이 달아나야 합니다. 그런데 경계에서는 $\mathsf{j}$의 값이 실수이므로, $c$가 실수가 아닌 동안에는 해가 경계에 닿지 못합니다. 위로 달아나면 $|\mathsf{j}|$가 끝없이 커지므로 그것도 안 됩니다. 그래서 $c$가 위쪽 반평면 안에서 움직이는 동안 해의 개수는 그대로이고, 아래쪽 반평면에서도 마찬가지입니다.

이제 세기 쉬운 $c$ 하나에서만 세면 됩니다. $|c|$가 아주 크면 해의 허수부도 커야 하고, 거기서는 $\mathsf{j}(z)$가 거의 $q^{-1}$입니다. $q^{-1} = c$인 $q$는 하나이므로 해도 하나입니다.

실수인 $c$를 뺀 까닭이 바로 이 "경계에 닿지 못한다"는 데 있습니다. 실수인 $c$에서는 해가 경계에 있을 수 있고, 그때는 경계의 두 점이 한꺼번에 해가 되기도 합니다.

## 증명

$\mathsf{j}$-함수의 진술을 "$\mathsf{j}$ (n)"으로 인용한다. $\mathbf{E}_4$는 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (3)의 것이고, 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다.

:::idea
$\mathbf{F}$ 안의 해의 개수를 중복도까지 세어 $n(c)$라 한다. $n(c)$가 국소적으로 일정하다는 것(루셰 정리), 따라서 두 반평면 $\operatorname{Im} c > 0$, $\operatorname{Im} c < 0$에서 각각 상수라는 것(연결), 그 상수가 $1$이라는 것($|c|$가 클 때)을 차례로 보인다.
:::

:::hint
$\mathsf{j}(z) = c$이면 $\mathbf{E}_4(z)^3 - c\,\mathbf{\Delta}(z) = 0$이다. 이것은 무게 $12$인 모듈러 형식의 영점이므로 $\mathbf{F}$ 안에는 유한 개뿐이다.
:::

:::hint
해를 중심으로 하는 작은 원판들을 $\mathbf{F}$에서 빼고 남은 곳에서 $|\mathsf{j}(z) - c|$는 어떤 양수보다 작아지지 않는다. $c'$이 그 양수보다 $c$에 가까우면 원판 밖에는 $c'$의 해가 없다.
:::

:::hint
$|c|$가 클 때: $1/\mathsf{j}(z)$를 $q$의 멱급수로 쓰면 $q$로 시작한다. 이런 함수는 $0$ 가까이에서 작은 값을 한 번씩만 갖는다.
:::

:::proof
**1의 증명.** $a \in \mathbf{F}^{\circ}$에 대하여
$$
\begin{aligned}
\varepsilon(a) = \min\Bigl\{&\frac{1}{2} - |\operatorname{Re} a|, \\
&|a| - 1,\ \operatorname{Im} a\Bigr\}
\end{aligned}
$$
로 두면 $\varepsilon(a) > 0$이다. $|z - a| < \varepsilon(a)$라 하자. 실수부와 허수부의 차는 절댓값이 $|z - a|$ 이하이므로 $|\operatorname{Re} z| \le |\operatorname{Re} a| + |z - a| < 1/2$이고 $\operatorname{Im} z \ge \operatorname{Im} a - |z - a| > 0$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]에 의해 $|z| \ge |a| - |z - a| > 1$이다. 따라서 $B(a, \varepsilon(a)) \subseteq \mathbf{F}^{\circ}$이고 $\mathbf{F}^{\circ}$는 열린집합이다.

아래에서 $c$는 실수가 아닌 복소수이고 $A(c) = \{z \in \mathbf{F} : \mathsf{j}(z) = c\}$이다.

**2의 증명, 첫째 단계: 해는 안쪽에 있고 유한 개이다.** $z \in A(c)$이면 $\mathsf{j}(z)$가 실수가 아니므로 $\mathsf{j}$ (4)에 의해 $|\operatorname{Re} z| \ne 1/2$이고 $|z| \ne 1$이다. $z \in \mathbf{F}$이므로 $z \in \mathbf{F}^{\circ}$이다. 곧 $A(c) \subseteq \mathbf{F}^{\circ}$이다.

$g_c = \mathbf{E}_4^3 - c\,\mathbf{\Delta}$로 두면 $g_c \in \mathbf{M}_{12}$이고 $g_c(\infty) = 1$이므로 $g_c$는 영함수가 아니다([[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (1)과 (2), [[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]의 (2)). $g_c(z) = \mathbf{\Delta}(z)(\mathsf{j}(z) - c)$이고 $\mathbf{\Delta}$의 값은 $0$이 아니므로([[modular-discriminant|모듈러 판별식]]의 (1)) $A(c)$는 $\mathbf{F}$에 있는 $g_c$의 영점 전체의 집합이고, [[zeros-of-modular-forms-along-orbits|모듈러 형식의 영점과 궤도]]의 (3)에 의해 유한집합이다.

$z$에서의 값이 $\mathsf{j}(z) - c$인 함수를 $\mathsf{j} - c$로 쓴다. $\mathsf{j}$는 상수함수가 아니고 $\mathfrak{H}$는 영역이므로([[upper-half-plane|상반평면]]의 (1)) $\mathsf{j} - c$의 모든 영점에서 중복도가 정해진다([[identity-theorem|일치 정리]]의 (4)). $z \in A(c)$의 중복도를 $\mu_c(z)$로 쓰고
$$
n(c) = \sum_{z \in A(c)} \mu_c(z)
$$
로 둔다. $n(c)$는 $0$ 이상인 정수이고, $A(c) = \emptyset$이면 $0$이다. $n(c) = 1$이면 자연수들의 합이 $1$이므로 $A(c)$의 원소는 정확히 하나이고 그 중복도는 $1$이다. 그러므로 모든 $c$에서 $n(c) = 1$임을 보이면 된다. 중복도가 $1$이면 도함수의 값이 $0$이 아니기 때문이다([[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (ii)).

**둘째 단계: $n(c)$는 국소적으로 일정하다.** 양의 실수 $\eta$가 있어, $|c' - c| < \eta$이고 실수가 아닌 모든 $c'$에서 $n(c') = n(c)$임을 보인다.

먼저 원판을 잡는다. $A(c)$의 점 $a$마다의 $\varepsilon(a)$와, $A(c)$의 서로 다른 두 점 $a$, $b$마다의 $|a - b|$는 유한 개의 양수이다. 양의 실수 $r$을 이 수들의 최솟값의 $\frac{1}{4}$로 둔다($A(c) = \emptyset$이면 $r = 1$로 둔다. 이때 아래의 원판은 하나도 없다). $a \in A(c)$이면 $C(a, r) \subseteq B(a, \varepsilon(a)) \subseteq \mathbf{F}^{\circ}$이다. $a \ne b$이면 $C(a, r)$와 $C(b, r)$는 만나지 않는다. 만나면 $|a - b| \le 2r \le |a - b|/2$가 되기 때문이다. $\mathbf{F}$에 있는 $\mathsf{j} - c$의 영점은 $A(c)$의 점뿐이므로, $C(a, r)$에 있는 영점은 $a$ 하나이다. 따라서 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (1)에 의해
$$
N(\mathsf{j} - c;\, a, r) = \mu_c(a)
$$
이다.

다음으로 원판 밖을 본다. $\mathsf{j}$ (5)에 의해 실수 $Y$가 있어 $\operatorname{Im} z \ge Y$이면 $|\mathsf{j}(z)| > |c| + 1$이고, 이때 $|\mathsf{j}(z) - c| > 1$이다. $\mathbf{F}$에서 $\operatorname{Im} z \le Y$이고 어느 원판 $B(a, r)$에도 들지 않는 점 전체의 집합을 $K$라 하자. $K$는 콤팩트 부분집합 $\{z \in \mathbf{F} : \operatorname{Im} z \le Y\}$([[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]]의 (1))에서 열린집합들의 점을 뺀 것이므로 닫힌집합이고 유계이며, 따라서 콤팩트 부분집합이다([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)). $K = \emptyset$이면 $\eta = 1$로 둔다. $K \ne \emptyset$이면 연속함수 $|\mathsf{j} - c|$는 $K$에서 최솟값을 갖고(같은 항목의 (4)), $K$에는 $\mathsf{j} - c$의 영점이 없으므로 그 최솟값 $\delta$는 양수이다. 이때 $\eta = \min\{\delta, 1\}$로 둔다. 어느 경우든 $\mathbf{F}$의 점 $z$가 어느 $B(a, r)$에도 들지 않으면
$$
|\mathsf{j}(z) - c| \ge \eta
$$
이다.

이제 $c'$이 실수가 아니고 $|c' - c| < \eta$라 하자. $\mathbf{F}$의 점 $z$가 어느 $B(a, r)$에도 들지 않으면 $|\mathsf{j}(z) - c| > |c' - c|$이므로 $\mathsf{j}(z) \ne c'$이다. 따라서 $A(c')$의 모든 점은 어떤 $a \in A(c)$의 $B(a, r)$에 들고, 원판들은 서로 만나지 않으므로 그 $a$는 하나이다. 특히 $A(c) = \emptyset$이면 $A(c') = \emptyset$이고 $n(c') = 0 = n(c)$이다.

$a \in A(c)$라 하자. $|z - a| = r$인 $z$는 $\mathbf{F}$의 점이고 어느 원판 $B(b, r)$에도 들지 않으므로
$$
|c - c'| < |\mathsf{j}(z) - c|
$$
이다. $\mathsf{j} - c' = (\mathsf{j} - c) + (c - c')$이므로 [[rouche-theorem|루셰 정리]]의 (2)에 의해
$$
\begin{aligned}
N(\mathsf{j} - c';\, a, r) &= N(\mathsf{j} - c;\, a, r) \\
&= \mu_c(a)
\end{aligned}
$$
이다. $B(a, r) \subseteq \mathbf{F}$이므로 $B(a, r)$에 있는 $\mathsf{j} - c'$의 영점은 정확히 $A(c') \cap B(a, r)$의 점이고, 왼쪽은 그 점들의 $\mu_{c'}$의 합이다. $A(c')$을 원판별로 나누어 더하면([[sum-over-a-finite-set|유한집합 위의 합]]의 (6))
$$
\begin{aligned}
n(c') &= \sum_{a \in A(c)} N(\mathsf{j} - c';\, a, r) \\
&= \sum_{a \in A(c)} \mu_c(a) = n(c)
\end{aligned}
$$
이다.

**셋째 단계: $n$은 두 반평면에서 각각 상수이다.** $H$를 $\{c \in \mathbb{C} : \operatorname{Im} c > 0\}$이나 $\{c \in \mathbb{C} : \operatorname{Im} c < 0\}$ 가운데 하나라 하자. $H$는 열린집합이고, $H$의 두 점을 잇는 선분의 점도 $H$에 들므로 $H$는 $\mathbb{C}$의 연결 부분집합이다([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (i)). $c_0 \in H$를 하나 잡고 $U = \{c \in H : n(c) = n(c_0)\}$으로 두자. 둘째 단계에 의해 $U$의 점마다 그 둘레의 $H$의 점은 모두 $U$에 들고, $H - U$의 점마다 그 둘레의 $H$의 점은 모두 $H - U$에 든다. 곧 $U$와 $H - U$는 둘 다 $H$에서 열린집합이다. $H$는 연결이고 $c_0 \in U$이므로 $U = H$이다([[connected-space|연결공간]]의 (1)).

**넷째 단계: $|c|$가 크면 $n(c) = 1$이다.** $\mathsf{j}$ (2)의 정수 $b_n$으로 $G(w) = \sum_{n=0}^{\infty} b_n w^n$으로 둔다. 이 급수는 $0 < |w| < 1$인 모든 $w$에서 수렴하므로([[q-expansion|주기함수의 q-전개]]의 (1)과 (3)) $G$는 $B(0, 1)$에서 정칙이고([[complex-power-series-is-holomorphic|복소 멱급수의 항별 미분]]), $G(0) = b_0 = 1$이며 $z \in \mathfrak{H}$에서 $G(q) = q\,\mathsf{j}(z)$이다. 여기서 $q = \exp(2\pi i z)$이다. $G$는 $0$에서 연속이므로 $0 < s < 1$인 실수 $s$가 있어 $|w| < s$이면 $G(w) \ne 0$이다. 정칙함수 $u : B(0, s) \to \mathbb{C}$를
$$
u(w) = \frac{w}{G(w)}
$$
로 정한다. $u(0) = 0$이고, 몫의 미분법([[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv))으로 $u'(0) = \dfrac{G(0) - 0 \cdot G'(0)}{G(0)^2} = 1$이다. $|q| < s$이면 $G(q) = q\,\mathsf{j}(z) \ne 0$이므로 $\mathsf{j}(z) \ne 0$이고
$$
u(q) = \frac{1}{\mathsf{j}(z)}
$$
이다.

$u'(0) \ne 0$이므로 $u$는 상수함수가 아니고 $B(0, s)$는 영역이다. [[open-mapping-theorem|정칙함수의 열린 사상 정리]]의 (3)의 (i)에 의해 $r \le \exp(-2\pi)$이고 $r < s$이며 그 항목의 (2)의 가정을 $p = 0$에서 만족하는 양의 실수 $r$이 있다. 그 항목의 (1)의 (i)의 $\delta$를 하나 잡으면 (2)에 의해, $0 < |v| < \delta$인 모든 $v$에 대하여 $N(u - v;\, 0, r) = 1$이다. 따라서 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (2)의 (iii)에 의해 $u(x) = v$인 $x \in B(0, r)$가 정확히 하나 있고, 그 점은 $u - v$의 중복도가 $1$인 영점이므로 $u'(x) \ne 0$이다. $u(0) = 0 \ne v$이므로 $x \ne 0$이다.

$Y_1 = -\dfrac{\ln r}{2\pi}$로 두면([[natural-logarithm|자연로그]]) $r \le \exp(-2\pi)$이므로 $Y_1 \ge 1$이고, $|q| = \exp(-2\pi \operatorname{Im} z)$이므로 $|q| < r$인 것은 정확히 $\operatorname{Im} z > Y_1$일 때이다. $\{z \in \mathbf{F} : \operatorname{Im} z \le Y_1\}$은 $i$를 원소로 갖는 콤팩트 부분집합이므로 여기서 $|\mathsf{j}|$는 최댓값 $M$을 갖는다. $c$가 실수가 아니고 $|c| > \max\{M, 1/\delta\}$라 하자. $v = 1/c$로 두면 $0 < |v| < \delta$이다. 위의 $x$를 이 $v$에 대하여 잡는다.

- (해가 있다) $0 < |x| < r < 1$이므로 [[q-expansion|주기함수의 q-전개]]의 (1)에 의해 $\exp(2\pi i z) = x$인 $z \in \mathfrak{H}$가 있다. 정수를 더해도 $\exp(2\pi i z)$는 그대로이므로 $|\operatorname{Re} z| \le 1/2$이게 잡을 수 있다. $|q| = |x| < r$이므로 $\operatorname{Im} z > Y_1 \ge 1$이고, 따라서 $|z| > 1$이며 $z \in \mathbf{F}$이다. $1/\mathsf{j}(z) = u(x) = 1/c$이므로 $\mathsf{j}(z) = c$이다.
- (해는 하나이다) $z$, $z_1 \in A(c)$라 하자. $|c| > M$이므로 두 점의 허수부는 $Y_1$보다 크다. 그러므로 $\exp(2\pi i z)$와 $\exp(2\pi i z_1)$은 $B(0, r)$의 점이고 $u$의 값이 둘 다 $1/c$이다. 그런 점은 $x$ 하나이므로 $\exp(2\pi i z) = \exp(2\pi i z_1)$이고, $z - z_1$은 정수이다. 첫째 단계에 의해 두 점은 $\mathbf{F}^{\circ}$에 들므로 $|\operatorname{Re} z - \operatorname{Re} z_1| < 1$이다. 따라서 $z = z_1$이다.
- (중복도는 $1$이다) $z \in A(c)$라 하자. 열린집합 $\{w \in \mathfrak{H} : \operatorname{Im} w > Y_1\}$에서 $\dfrac{1}{\mathsf{j}(w)} = u(\exp(2\pi i w))$이다. $z$에서 양변을 미분하면(복소 미분의 법칙의 (3)의 (iv)와 (5))
  $$
  -\frac{\mathsf{j}'(z)}{\mathsf{j}(z)^2} = 2\pi i\,x\,u'(x)
  $$
  이고 오른쪽은 $0$이 아니다. 따라서 $\mathsf{j}'(z) \ne 0$이고 $\mu_c(z) = 1$이다([[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (iii)).

그러므로 $n(c) = 1$이다.

**2의 증명의 끝.** 실수 $t > \max\{M, 1/\delta\}$를 하나 잡으면 $it$와 $-it$는 실수가 아니고 절댓값이 $t$이므로 넷째 단계에 의해 $n(it) = n(-it) = 1$이다. $it$는 위쪽, $-it$는 아래쪽 반평면의 점이므로 셋째 단계에 의해 실수가 아닌 모든 $c$에서 $n(c) = 1$이다.

**3의 증명.** $c = \mathsf{j}(z)$라 하고, $\mathsf{j}(z_0) = c$인 하나뿐인 점 $z_0 \in \mathbf{F}$를 잡는다. [[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]]의 (2)에 의해 $\gamma \cdot z \in \mathbf{F}$인 $\gamma \in SL_2(\mathbb{Z})$가 있고 $\mathsf{j}(\gamma \cdot z) = c$이므로 $\gamma \cdot z = z_0$이다. $\mathsf{j}(w) = c$이면 같은 까닭으로 $w$도 $z_0$과 동치이므로 $w$와 $z$는 동치이다.

$\gamma$의 아랫줄을 $(c_1, d_1)$이라 하자. 모든 $y \in \mathfrak{H}$에서 $\mathsf{j}(\gamma \cdot y) = \mathsf{j}(y)$이므로, $z$에서 미분하면 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (6)에 의해
$$
\mathsf{j}'(z) = \frac{\mathsf{j}'(z_0)}{(c_1 z + d_1)^2} \ne 0
$$
이다. $z_0 \in \mathbf{F}^{\circ}$이므로 $z_0$은 $i$, $\rho$, $\rho + 1$ 가운데 어느 것도 아니다(셋은 모두 절댓값이 $1$이다). [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (4)와 (5)에 의해 $z_0$의 안정자는 $\{I_2, -I_2\}$이고 $e_{z_0} = 1$이며, 동치인 점에서 $e$의 값은 같으므로 $e_z = 1$이다.
:::

## 예시와 반례

:::example[$c = \mathsf{j}\bigl(\frac{1}{4} + i\bigr)$]
$\frac{1}{4} + i$는 $\mathbf{F}^{\circ}$의 점입니다. 급수로 셈하면 $\mathsf{j}\bigl(\frac{1}{4} + i\bigr)$는 약 $669.29 - 173.44\,i$이고 실수가 아닙니다. 그러므로 $\mathbf{F}$에서 이 값을 갖는 점은 $\frac{1}{4} + i$뿐입니다. 켤레인 값 $669.29 + 173.44\,i$(어림)를 갖는 점은 $-\frac{1}{4} + i$입니다. $\mathsf{j}(-\overline{z}) = \overline{\mathsf{j}(z)}$이기 때문입니다.
:::

:::counterexample[실수인 값 $c = 0$]
(2)에서 "실수가 아닌"을 뺄 수 없습니다. $\mathsf{j}(\rho) = \mathsf{j}(\rho + 1) = 0$이므로 $\mathbf{F}$에 $\mathsf{j}(z) = 0$인 점이 둘 이상 있고, 두 점은 $\mathbf{F}^{\circ}$에 있지 않습니다. $\mathsf{j}'(\rho)$도 $0$입니다. $\mathsf{j} = \mathbf{E}_4^3/\mathbf{\Delta}$에서 분자의 영점 $\rho$의 중복도가 $3$ 이상이기 때문입니다.
:::

## 확인 질문

:::check[둘째 단계에서 $c'$이 실수가 아니라는 가정은 어디에 쓰이는가?]
$A(c')$의 점이 원판 안에 든다는 것과 루셰 정리를 쓰는 데에는 $|c' - c| < \eta$만 있으면 됩니다. $c'$이 실수가 아니라는 가정은 $n(c')$을 정하기로 한 범위를 지키는 데에만 쓰입니다. 정작 중요한 것은 $c$가 실수가 아니라는 가정입니다. 그 덕분에 해가 $\mathbf{F}^{\circ}$에 들고, 해를 둘러싼 원판을 $\mathbf{F}$ 안에 잡을 수 있습니다.
:::

:::check[$\mathsf{j}(z) = 1000 + i$인 점 $z$는 $\mathfrak{H}$에 몇 개 있는가?]
무한히 많습니다. $\mathbf{F}$에는 하나뿐이지만, $z$가 그런 점이면 모든 정수 $n$에서 $z + n$도 그런 점입니다. (3)에 의해 그런 점은 모두 서로 동치입니다. 곧 궤도 하나를 이룹니다.
:::
