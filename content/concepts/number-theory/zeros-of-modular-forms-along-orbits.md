---
title: 모듈러 형식의 영점과 궤도
title_en: Zeros of Modular Forms along Orbits
aliases: [모듈러 형식의 영점, 궤도별 영점의 중복도, zeros of modular forms, order of vanishing along an orbit]
kind: theorem
field: number-theory
msc: ["11"]
level: undergrad
summary: "영함수가 아닌 모듈러 형식에서, SL₂(ℤ) 로 서로 옮겨지는 두 점은 영점의 중복도가 같다. 기본 영역 안의 영점은 유한 개이고, 따라서 영점이 있는 궤도도 유한 개이다. 그래서 궤도마다 중복도를 e 로 나누어 더한 수를 유한집합 위의 합으로 정할 수 있다."
requires: [modular-form, products-of-modular-forms, operations-on-q-expansions, upper-half-plane, moebius-action-on-upper-half-plane, modular-group-is-a-free-product, fundamental-domain-of-sl2z, equivalent-points-in-fundamental-domain, orbit-of-an-action, complex-derivative, complex-derivative-rules, zeros-of-holomorphic-functions, identity-theorem, finitely-many-zeros-in-a-closed-disk, complex-plane-as-metric-space, modulus-of-complex-number, finite-set, subset-of-finite-set, image-of-finite-set, sum-over-a-finite-set]
proof: full
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.2절, Theorem 3.5 와 그 앞 문단, p.11"
    checked: original
    note: "점에서의 차수와 (4)의 합의 근거이다. 출처의 Theorem 3.5 는 이 합에 v_{i∞}(F) 를 더한 수가 k/12 라는 등식이다. 출처는 기본 영역의 점마다 더하고, 이 항목은 궤도마다 더한다. 이 항목은 합이 정해진다는 데까지만 보인다."
  - ref: stein-modular-forms
    loc: "2.2절 Structure Theorem for Level 1 Modular Forms 첫 문단과 Theorem 2.11 (Valence Formula), p.17–18"
    checked: original
    note: "출처는 0 이 아닌 유리형 함수 f 의 w 에서의 차수 ord_w(f) 를 f(z)/(w − z)ⁿ 이 w 에서 정칙인 가장 큰 정수 n 으로 정한다. f 가 정칙이면 이 항목의 점에서의 차수와 같다. Theorem 2.11 은 i 에서 1/2, ρ 에서 1/3 을 곱해 더한 합에 ord_∞(f) 를 더하면 k/12 라는 등식이고, 증명은 다른 책(Serre)에 미룬다. 이 항목은 합이 정해진다는 데까지만 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{M}_k$는 [[modular-form]], 상반평면 $\mathfrak{H}$는 [[upper-half-plane]], 군 $SL_2(\mathbb{Z})$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 그 작용 $\gamma \cdot z$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]], 기본 영역 $\mathbf{F}$는 [[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]], 점마다의 자연수 $e_z$는 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (5), 궤도는 [[orbit-of-an-action]]의 것이다. 영점과 그 중복도는 [[zeros-of-holomorphic-functions]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set]]의 것이다. 이 항목에서 궤도는 모두 $SL_2(\mathbb{Z})$의 $\mathfrak{H}$ 위의 작용의 궤도이다.

**점에서의 차수.** $k$가 정수이고 $f \in \mathbf{M}_k$가 영함수가 아니며 $z \in \mathfrak{H}$라 하자. $f(z) \ne 0$이면 $\operatorname{ord}_z(f) = 0$으로 두고, $f(z) = 0$이면 $\operatorname{ord}_z(f)$를 $f$의 영점 $z$의 중복도로 둔다. $\mathfrak{H}$는 영역이고 $f$는 영함수가 아니므로 중복도가 정해진다([[identity-theorem]]의 (4)).

다음이 성립한다. 아래에서 $k$, $l$은 정수이고 $f \in \mathbf{M}_k$는 영함수가 아니다.

1. (궤도에서 일정하다) 모든 $\gamma \in SL_2(\mathbb{Z})$와 $z \in \mathfrak{H}$에서 $\operatorname{ord}_{\gamma \cdot z}(f) = \operatorname{ord}_z(f)$이다.
2. (곱) $g \in \mathbf{M}_l$이 영함수가 아니면 모든 $z \in \mathfrak{H}$에서 $\operatorname{ord}_z(fg) = \operatorname{ord}_z(f) + \operatorname{ord}_z(g)$이다. $c$가 $0$이 아닌 복소수이면 $\operatorname{ord}_z(cf) = \operatorname{ord}_z(f)$이다.
3. (유한성) $\{z \in \mathbf{F} : f(z) = 0\}$은 유한집합이다. $f$의 영점을 원소로 갖는 궤도 전체의 집합도 유한집합이다.

**궤도에서의 차수.** 궤도 $\mathcal{O}$에 대하여, $z \in \mathcal{O}$일 때의 $\operatorname{ord}_z(f)$와 $e_z$는 (1)과 동치인 점과 안정자의 (5)에 의해 $z$에 따라 달라지지 않는다. 이 두 수를 각각 $\operatorname{ord}_{\mathcal{O}}(f)$, $e_{\mathcal{O}}$로 쓴다.

4. (궤도별 합) $\operatorname{ord}_{\mathcal{O}}(f) \ne 0$인 궤도 $\mathcal{O}$ 전체의 집합을 $E$라 하면 $E$는 유한집합이다. $E$를 포함하는, 궤도의 유한집합 $E'$이 무엇이든
   $$
   \sum_{\mathcal{O} \in E'} \frac{\operatorname{ord}_{\mathcal{O}}(f)}{e_{\mathcal{O}}} = \sum_{\mathcal{O} \in E} \frac{\operatorname{ord}_{\mathcal{O}}(f)}{e_{\mathcal{O}}}
   $$
   이다. 이 수를 $\sum_{\mathcal{O}} \operatorname{ord}_{\mathcal{O}}(f)/e_{\mathcal{O}}$로 쓴다. 이 수는 $0$ 이상이고, $0$인 것은 정확히 $f$가 $\mathfrak{H}$에 영점을 갖지 않을 때이다. $g \in \mathbf{M}_l$이 영함수가 아니면
   $$
   \begin{aligned}
   &\sum_{\mathcal{O}} \frac{\operatorname{ord}_{\mathcal{O}}(fg)}{e_{\mathcal{O}}} \\
   &\quad = \sum_{\mathcal{O}} \frac{\operatorname{ord}_{\mathcal{O}}(f)}{e_{\mathcal{O}}} \\
   &\qquad + \sum_{\mathcal{O}} \frac{\operatorname{ord}_{\mathcal{O}}(g)}{e_{\mathcal{O}}}
   \end{aligned}
   $$
   이다.
:::

:::english
$\mathbf{M}_k$, the upper half-plane $\mathfrak{H}$, the group $SL_2(\mathbb{Z})$, its action $\gamma \cdot z$, the fundamental domain $\mathbf{F}$, the natural number $e_z$ attached to each point, and orbits are those of the entries on modular forms and cusp forms, on the upper half-plane, on the modular group as a free product, on the action of $SL_2(\mathbb{Z})$ on the upper half-plane, on the fundamental domain, of (5) of the entry on equivalent points in the fundamental domain, and of the entry on orbits. Zeros and their multiplicities are those of the entry on zeros of holomorphic functions, and sums over a finite set are those of the entry bearing that name. In this entry every orbit is an orbit of the action of $SL_2(\mathbb{Z})$ on $\mathfrak{H}$.

**Order at a point.** Let $k$ be an integer, let $f \in \mathbf{M}_k$ not be the zero function, and let $z \in \mathfrak{H}$. If $f(z) \ne 0$ we put $\operatorname{ord}_z(f) = 0$, and if $f(z) = 0$ we let $\operatorname{ord}_z(f)$ be the multiplicity of the zero $z$ of $f$. The multiplicity is defined because $\mathfrak{H}$ is a region and $f$ is not the zero function.

The following hold. Below, $k$ and $l$ are integers and $f \in \mathbf{M}_k$ is not the zero function.

1. (Constant on orbits) $\operatorname{ord}_{\gamma \cdot z}(f) = \operatorname{ord}_z(f)$ for every $\gamma \in SL_2(\mathbb{Z})$ and $z \in \mathfrak{H}$.
2. (Products) If $g \in \mathbf{M}_l$ is not the zero function, then $\operatorname{ord}_z(fg) = \operatorname{ord}_z(f) + \operatorname{ord}_z(g)$ for every $z \in \mathfrak{H}$. If $c$ is a nonzero complex number, then $\operatorname{ord}_z(cf) = \operatorname{ord}_z(f)$.
3. (Finiteness) $\{z \in \mathbf{F} : f(z) = 0\}$ is a finite set. The set of all orbits that contain a zero of $f$ is also finite.

**Order on an orbit.** For an orbit $\mathcal{O}$, the numbers $\operatorname{ord}_z(f)$ and $e_z$ with $z \in \mathcal{O}$ do not depend on $z$, by (1) and by (5) of the entry on equivalent points. We write them $\operatorname{ord}_{\mathcal{O}}(f)$ and $e_{\mathcal{O}}$ respectively.

4. (Sum over orbits) Let $E$ be the set of all orbits $\mathcal{O}$ with $\operatorname{ord}_{\mathcal{O}}(f) \ne 0$; it is a finite set. For every finite set $E'$ of orbits containing $E$,
   $$
   \sum_{\mathcal{O} \in E'} \frac{\operatorname{ord}_{\mathcal{O}}(f)}{e_{\mathcal{O}}} = \sum_{\mathcal{O} \in E} \frac{\operatorname{ord}_{\mathcal{O}}(f)}{e_{\mathcal{O}}}.
   $$
   We write this number as $\sum_{\mathcal{O}} \operatorname{ord}_{\mathcal{O}}(f)/e_{\mathcal{O}}$. It is at least $0$, and it is $0$ exactly when $f$ has no zero in $\mathfrak{H}$. If $g \in \mathbf{M}_l$ is not the zero function, then
   $$
   \begin{aligned}
   &\sum_{\mathcal{O}} \frac{\operatorname{ord}_{\mathcal{O}}(fg)}{e_{\mathcal{O}}} \\
   &\quad = \sum_{\mathcal{O}} \frac{\operatorname{ord}_{\mathcal{O}}(f)}{e_{\mathcal{O}}} \\
   &\qquad + \sum_{\mathcal{O}} \frac{\operatorname{ord}_{\mathcal{O}}(g)}{e_{\mathcal{O}}}.
   \end{aligned}
   $$
:::

## 직관

$f(\gamma \cdot z) = (cz + d)^k f(z)$이고 $(cz + d)^k$은 $0$이 되지 않으므로, 한 점이 영점이면 그 궤도의 모든 점이 영점입니다. 궤도는 무한집합이어서 영점이 하나라도 있으면 $\mathfrak{H}$ 안의 영점은 무한히 많습니다. 그러므로 영점을 세려면 점이 아니라 궤도를 세어야 합니다.

궤도를 세는 일은 $\mathbf{F}$ 안의 영점을 세는 일로 바뀝니다. $\mathbf{F}$는 위로 끝없이 뻗어 있지만, $\infty$에서 유계라는 조건 덕분에 충분히 높은 곳에는 영점이 없습니다. 남은 부분은 닫힌 원판 하나로 덮이고, 그 안의 영점은 유한 개입니다.

$e_{\mathcal{O}}$로 나누는 까닭은 $i$나 $\rho$의 둘레에서 $\mathbf{F}$가 차지하는 몫이 작기 때문입니다. 보통의 안쪽 점은 $\mathbf{F}$가 그 둘레를 다 덮지만, $i$의 둘레는 절반만 덮습니다. 이 나누기가 세기에 꼭 맞는다는 것은 이 강의의 뒤에서 증명합니다.

## 증명

$z \in \mathfrak{H}$, $0$ 이상인 정수 $m$에 대하여 다음이 성립한다. **($\ast$)** $\operatorname{ord}_z(f) = m$인 것은 정확히, 정칙함수 $h : \mathfrak{H} \to \mathbb{C}$가 있어 $h(z) \ne 0$이고 모든 $w \in \mathfrak{H}$에서 $f(w) = (w - z)^m h(w)$일 때이다. $m \ge 1$이면 [[zeros-of-holomorphic-functions]]의 (1)이고, $m = 0$이면 $h = f$로 두면 된다.

:::idea
$\gamma \cdot w - \gamma \cdot z$는 $w - z$에 $0$이 되지 않는 정칙함수를 곱한 것이다. 그래서 $\gamma \cdot z$에서의 분해가 $z$에서의 분해로 옮겨진다.
:::

:::hint
$\mathbf{F}$에서 허수부가 $Y$ 이하인 부분을 $\mathfrak{H}$ 안의 닫힌 원판 하나로 덮어 보라. 중심을 허수축의 높은 곳에 둔다.
:::

:::proof
**1의 증명.** $\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$라 하자. $w \in \mathfrak{H}$이면 $ad - bc = 1$이므로
$$
\begin{aligned}
&\gamma \cdot w - \gamma \cdot z \\
&\quad = \frac{aw + b}{cw + d} - \frac{az + b}{cz + d} \\
&\quad = \frac{(ad - bc)(w - z)}{(cw + d)(cz + d)} \\
&\quad = \frac{w - z}{(cw + d)(cz + d)}
\end{aligned}
$$
이다. $m = \operatorname{ord}_{\gamma \cdot z}(f)$라 하고 ($\ast$)로 $f(u) = (u - \gamma \cdot z)^m h(u)$, $h(\gamma \cdot z) \ne 0$인 정칙함수 $h$를 잡는다. [[modular-form]]의 (1)에 의해
$$
\begin{aligned}
f(w) &= (cw + d)^{-k} f(\gamma \cdot w) \\
&= (w - z)^m\,h_1(w), \\
h_1(w) &= (cw + d)^{-k-m}(cz + d)^{-m} \\
&\quad \cdot h(\gamma \cdot w)
\end{aligned}
$$
이다. $h_1$은 정칙함수이고([[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (6)과 [[complex-derivative-rules]]의 (2), (4), (5)) $h_1(z) \ne 0$이므로 ($\ast$)에 의해 $\operatorname{ord}_z(f) = m$이다.

**2의 증명.** $fg$는 영함수가 아닌 $\mathbf{M}_{k+l}$의 원소이다([[products-of-modular-forms]]의 (2)). $f(w) = (w - z)^m h(w)$, $g(w) = (w - z)^n p(w)$이고 $h(z)$, $p(z) \ne 0$이면 $(fg)(w) = (w - z)^{m+n}(hp)(w)$이고 $(hp)(z) \ne 0$이다. $cf$는 상수함수 $c \in \mathbf{M}_0$과의 곱이고 $\operatorname{ord}_z(c) = 0$이다.

**3의 증명.** [[operations-on-q-expansions]]의 (5)의 (ii)에 의해 $\operatorname{Im} z \ge Y$이면 $f(z) \ne 0$인 실수 $Y$가 있다. $Y$를 키워도 되므로 $Y \ge 1$이라 하고 $R = 2Y^2$으로 둔다. $z = x + yi \in \mathbf{F}$이고 $f(z) = 0$이라 하자. $y < Y$이고, $y \ge \sqrt{3}/2$이므로([[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]]의 (1)) $2y - 1 \ge \sqrt{3} - 1 > 1/2$이다. 따라서
$$
y^2 \le Y^2 = \frac{R}{2} \le R(2y - 1)
$$
이고, $x^2 \le 1/4$과 함께
$$
\begin{aligned}
|z - iR|^2 &= x^2 + y^2 - 2Ry + R^2 \\
&\le \frac{1}{4} - R + R^2 \\
&= \Bigl(R - \frac{1}{2}\Bigr)^2
\end{aligned}
$$
이다. $R \ge 2$이므로 $z$는 닫힌 공 $C(iR, R - 1/2)$의 점이다. 이 공의 점의 허수부는 $1/2$ 이상이므로 공은 $\mathfrak{H}$에 포함된다. $\mathfrak{H}$는 영역이고 $f$는 영함수가 아니므로, [[finitely-many-zeros-in-a-closed-disk|닫힌 원판 안의 영점은 유한 개]]의 (1)과 (2)의 (iii)에 의해 이 공 안의 $f$의 영점은 유한 개이다. 유한집합의 부분집합은 유한집합이므로([[subset-of-finite-set]]의 1) 첫 문장이 성립한다.

$f$의 영점을 원소로 갖는 궤도 $\mathcal{O}$는 (1)에 의해 모든 점이 $f$의 영점이고, $\mathbf{F}$의 점을 갖는다(SL₂(ℤ) 의 기본 영역의 (2)). 따라서 이런 궤도 전체의 집합은, $z$에서의 값이 $z$의 궤도인 함수에 의한 유한집합 $\{z \in \mathbf{F} : f(z) = 0\}$의 상이고, 유한집합이다([[image-of-finite-set]]의 1).

**4의 증명.** $\operatorname{ord}_{\mathcal{O}}(f) \ne 0$인 것은 정확히 $\mathcal{O}$가 $f$의 영점을 원소로 가질 때이므로 $E$는 (3)의 유한집합이다. $E' - E$의 궤도에서는 더하는 수가 $0$이므로 두 합이 같다([[sum-over-a-finite-set]]의 (5)의 (iii)). $E$의 궤도에서는 더하는 수가 모두 양수이므로 합은 $0$ 이상이고, $0$인 것은 정확히 $E = \emptyset$일 때이다. $f$, $g$의 $E$를 각각 $E_f$, $E_g$라 하면 (2)에 의해 $fg$의 $E$는 $E_f \cup E_g$이다. 세 합을 모두 유한집합 $E_f \cup E_g$ 위의 합으로 쓰면 등식은 (2)와 합의 선형성(같은 항목의 (4)의 (i))이다.
:::

## 예시와 반례

:::example[$0$이 아닌 상수함수]
무게 $0$인 모듈러 형식입니다. 영점이 없으므로 모든 점에서 차수가 $0$이고 $E = \emptyset$입니다. 궤도별 합은 빈 합 $0$입니다.
:::

:::example[$i$와 $\rho$의 궤도에만 중복도 $1$인 영점이 있을 때의 합]
그런 $f$가 있다면 $e_i = 2$, $e_\rho = 3$이므로 궤도별 합은 $\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$입니다. $\rho + 1$도 $\mathbf{F}$의 점이고 영점이지만 $\rho$와 같은 궤도에 있으므로 따로 더하지 않습니다. $\mathbf{F}$ 안의 영점은 셋이고 궤도는 둘입니다. 이런 $f$가 정말 있는지는 이 항목이 말하지 않습니다.
:::

:::counterexample[$\mathbf{F}$ 대신 $\mathfrak{H}$ 전체에서 센 영점]
$f(z_0) = 0$이면 (1)에 의해 모든 정수 $n$에서 $f(z_0 + n) = 0$입니다. 영점이 하나라도 있으면 $\mathfrak{H}$ 안의 영점은 무한히 많습니다. (3)의 $\mathbf{F}$를 $\mathfrak{H}$로 바꾸면 영점이 있는 모든 $f$에서 거짓이 됩니다.
:::

:::counterexample[주기만 있고 $S$에 대한 등식이 없는 함수 $1 - 1000q$]
$q$-전개를 갖지만 모듈러 형식이 아닌 함수입니다. $q = 1/1000$이면 $0$이므로 $z_0 = \dfrac{\ln 1000}{2\pi}\,i$가 영점입니다. $S \cdot z_0 = \dfrac{2\pi}{\ln 1000}\,i$의 허수부는 약 $0.91$이고 여기서 $q$는 약 $0.0033$이므로 함수의 값은 약 $-2.3$입니다. 같은 궤도의 두 점 가운데 하나만 영점입니다.
:::

## 확인 질문

:::check[$f \in \mathbf{M}_k$가 영함수가 아닐 때 $\operatorname{ord}_i(f)$의 짝수, 홀수를 $k$로 말할 수 있는가?]
말할 수 있습니다. $k$는 짝수이고([[modular-form]]의 (2)), $\operatorname{ord}_i(f)$와 $k/2$는 둘 다 짝수이거나 둘 다 홀수입니다. $m = \operatorname{ord}_i(f)$, $f(z) = (z - i)^m h(z)$, $h(i) \ne 0$이라 합시다. $-\dfrac{1}{z} - i = \dfrac{-i(z - i)}{z}$이므로 $f(-1/z) = z^k f(z)$는 $z \ne i$에서
$$
\Bigl(\frac{-i}{z}\Bigr)^m h(-1/z) = z^k h(z)
$$
가 됩니다. 양변이 연속이므로 $z = i$에서도 성립하고, 거기서 $(-1)^m h(i) = i^k h(i)$입니다. $i^k = (-1)^{k/2}$이므로 $(-1)^m = (-1)^{k/2}$입니다.
:::

:::check[$\mathbf{F}$ 안의 영점이 유한 개라는 것에 $\infty$에서 유계라는 조건은 어디에 쓰였는가?]
허수부가 $Y$ 이상인 곳에 영점이 없다는 데에 쓰였습니다. 닫힌 원판 하나로 덮을 수 있는 것은 $\mathbf{F}$의 허수부가 $Y$ 이하인 부분뿐이므로, 그 위쪽에 영점이 없다는 것을 따로 알아야 합니다. 그것은 $q$-전개의 $0$이 아닌 첫 항에서 나왔습니다.
:::
