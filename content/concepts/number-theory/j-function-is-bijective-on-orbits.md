---
title: j-함수는 궤도를 하나씩 가른다
title_en: The j-Function Separates Orbits
aliases: [𝗃 는 궤도의 집합에서 ℂ 로의 전단사, 𝗃 의 실수인 값, j-function as a bijection on orbits]
kind: theorem
field: number-theory
msc: ["11F03"]
level: undergrad
proof: full
summary: "두 점에서 𝗃 의 값이 같은 것은 정확히 두 점이 SL₂(ℤ) 의 작용으로 서로 옮겨질 때이고, 모든 복소수가 𝗃 의 값이다. 곧 𝗃 는 궤도의 집합에서 복소수 전체로 가는 전단사를 준다. 기본 영역에서 𝗃 의 값이 실수인 점은 허수축과 경계의 점뿐이다."
requires: [injective-surjective-bijective, orbit-of-an-action, square-root-exists, intermediate-value-theorem, continuous-function, complex-plane-as-metric-space, open-set-in-metric-space, open-sets-of-a-metric-space, open-mapping-theorem, upper-half-plane, modular-group-is-a-free-product, moebius-action-on-upper-half-plane, fundamental-domain-of-sl2z, equivalent-points-in-fundamental-domain, finitely-many-moebius-returns, q-expansion, operations-on-q-expansions, products-of-modular-forms, weight-zero-modular-forms-are-constant, q-expansion-of-eisenstein-series, modular-discriminant, discriminant-is-a-cusp-form, j-function, non-real-values-of-j, power-function-is-continuous, invariant-functions-are-polynomials-in-j]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.2절 Basic Results, Theorem 3.5, p.11; 3.9절 첫 문단과 Exercise 3.32 의 1, p.26–27; Examples, p.28"
    checked: original
    note: "3.9절은 SL₂(ℤ) 로 불변인 함수가 궤도의 집합 'Γ \\ H' 에서 ℂ 로 가는 함수를 정한다고 적는다. (1)과 (2)는 Theorem 3.5 를 무게 0 인 함수로 넓힌 것(Exercise 3.32)에서도 얻을 수 있다. 이 항목은 그 정리를 쓰지 않고, 실수가 아닌 값에서의 결과를 열린 사상 정리로 실수인 값까지 넓힌다. p.28 의 표에는 (5)에 맞는 값이 있다. j(i√2) = 8000, j(i√3) = 54000, j(2i) = 287496 은 C₁ 의 점에서 1728 이상이고, j((1 + i√7)/2) = −3375 와 j((1 + i√11)/2) = −32768 은 C₃ 을 1 만큼 옮긴 직선에서 0 이하이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 군 $SL_2(\mathbb{Z})$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 그 작용은 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]], 기본 영역 $\mathbf{F}$는 [[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]], $SL_2(\mathbb{Z})$-동치와 $\rho = \exp(2\pi i/3)$은 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]], 함수 $\mathsf{j}$는 [[j-function|j-함수]]의 것이다. 궤도는 [[orbit-of-an-action|궤도]], 전사와 전단사는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이고, 아래에서 궤도는 $SL_2(\mathbb{Z})$의 $\mathfrak{H}$ 위의 작용의 궤도이다. "실수"는 허수부가 $0$인 복소수도 가리킨다.

1. (값이 같은 두 점) $z$, $w \in \mathfrak{H}$에 대하여 $\mathsf{j}(z) = \mathsf{j}(w)$인 것은 정확히 $z$와 $w$가 $SL_2(\mathbb{Z})$-동치일 때이다.
2. (전사) 모든 복소수 $c$에 대하여 $\mathsf{j}(z) = c$인 $z \in \mathbf{F}$가 있다. 특히 $\mathsf{j} : \mathfrak{H} \to \mathbb{C}$는 전사이다.
3. (궤도의 집합) 궤도 $\mathcal{O}$에 $\mathcal{O}$의 점에서의 $\mathsf{j}$의 값을 대응시키는 함수는, 궤도 전체의 집합에서 $\mathbb{C}$로의 전단사이다. 곧 모든 복소수 $c$에서 $\{z \in \mathfrak{H} : \mathsf{j}(z) = c\}$는 궤도 하나이다.
4. (실수인 값) $z \in \mathbf{F}$에 대하여 $\mathsf{j}(z)$가 실수인 것은 정확히 $\operatorname{Re} z = 0$이거나 $|\operatorname{Re} z| = 1/2$이거나 $|z| = 1$일 때이다.
5. (세 곡선에서의 값) $\mathbf{F}$의 세 부분집합
   $$
   \begin{aligned}
   C_1 &= \{it : t \ge 1\}, \\
   C_2 &= \Bigl\{-x + \sqrt{1 - x^2}\,i \\
   &\qquad : 0 \le x \le \frac{1}{2}\Bigr\}, \\
   C_3 &= \Bigl\{-\frac{1}{2} + it : t \ge \frac{\sqrt{3}}{2}\Bigr\}
   \end{aligned}
   $$
   에서 $t$와 $x$는 실수이다. $\mathsf{j}$는 $C_1$, $C_2$, $C_3$을 차례로 $1728$ 이상인 실수 전체, $0$ 이상 $1728$ 이하인 실수 전체, $0$ 이하인 실수 전체로 일대일로 옮긴다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the group $SL_2(\mathbb{Z})$, its action, the fundamental domain $\mathbf{F}$, $SL_2(\mathbb{Z})$-equivalence with $\rho = \exp(2\pi i/3)$, and the function $\mathsf{j}$ are those of the entries on the upper half-plane, on the modular group as a free product, on the action of $SL_2(\mathbb{Z})$ on the upper half-plane, on the fundamental domain, on equivalent points in the fundamental domain, and on the $\mathsf{j}$-function. Orbits are those of the entry on orbits, surjections and bijections those of the entry on injective, surjective and bijective functions; below, every orbit is an orbit of the action of $SL_2(\mathbb{Z})$ on $\mathfrak{H}$. "Real" also refers to a complex number with imaginary part $0$.

1. (Two points with the same value) For $z$, $w \in \mathfrak{H}$ we have $\mathsf{j}(z) = \mathsf{j}(w)$ exactly when $z$ and $w$ are $SL_2(\mathbb{Z})$-equivalent.
2. (Surjectivity) For every complex number $c$ there is $z \in \mathbf{F}$ with $\mathsf{j}(z) = c$. In particular $\mathsf{j} : \mathfrak{H} \to \mathbb{C}$ is surjective.
3. (The set of orbits) The function sending an orbit $\mathcal{O}$ to the value of $\mathsf{j}$ at the points of $\mathcal{O}$ is a bijection from the set of all orbits to $\mathbb{C}$. That is, $\{z \in \mathfrak{H} : \mathsf{j}(z) = c\}$ is a single orbit for every complex number $c$.
4. (Real values) For $z \in \mathbf{F}$, the value $\mathsf{j}(z)$ is real exactly when $\operatorname{Re} z = 0$ or $|\operatorname{Re} z| = 1/2$ or $|z| = 1$.
5. (Values on three curves) Consider the three subsets of $\mathbf{F}$
   $$
   \begin{aligned}
   C_1 &= \{it : t \ge 1\}, \\
   C_2 &= \Bigl\{-x + \sqrt{1 - x^2}\,i \\
   &\qquad : 0 \le x \le \frac{1}{2}\Bigr\}, \\
   C_3 &= \Bigl\{-\frac{1}{2} + it : t \ge \frac{\sqrt{3}}{2}\Bigr\},
   \end{aligned}
   $$
   where $t$ and $x$ are real. Then $\mathsf{j}$ maps $C_1$, $C_2$, $C_3$ one-to-one onto the set of all real numbers at least $1728$, the set of all real numbers between $0$ and $1728$ inclusive, and the set of all real numbers at most $0$, respectively.
:::

## 직관

$\mathsf{j}$는 $SL_2(\mathbb{Z})$로 옮겨도 값이 같으므로 한 궤도에 수 하나를 붙입니다. 이 정리는 그 수가 궤도의 완전한 이름표라는 말입니다. 다른 궤도에는 다른 수가 붙고, 쓰이지 않는 수도 없습니다. 그래서 두 점이 같은 궤도에 있는지를 행렬을 찾지 않고 수 하나로 판정할 수 있습니다.

[[non-real-values-of-j|j 의 실수가 아닌 값]]의 결과로 실수가 아닌 값에서는 이미 압니다. 실수인 값에서 두 궤도가 같은 이름표를 가졌다고 해 봅시다. 정칙함수는 열린집합을 열린집합으로 옮기므로, 두 점을 조금씩 움직이면 실수가 아닌 같은 값을 갖게 할 수 있습니다. 그런데 처음 두 점이 동치가 아니면 가까운 점들도 서로 동치가 아니어서, 실수가 아닌 값에서의 결과에 어긋납니다.

(5)는 $\mathbf{F}$의 왼쪽 절반의 테두리를 따라간 그림입니다. $C_3$을 위에서 $\rho$까지 내려오고, $C_2$를 따라 $i$까지 가고, $C_1$을 따라 올라가면 $\mathsf{j}$의 값은 절댓값이 큰 음수에서 $0$, $1728$을 지나 끝없이 커지며 실수를 한 번씩 훑습니다.

## 증명

"$\mathsf{j}$ (n)"은 [[j-function|j-함수]]의 번호이다. $\mathbf{E}_4$는 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (3)의 것이고, 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다.

:::idea
(1)은 열린 사상 정리로 실수인 값을 실수가 아닌 값으로 옮겨 [[non-real-values-of-j|j 의 실수가 아닌 값]]의 (3)을 쓴다. (2)는 $c$가 값이 아니면 $\mathbf{E}_4^3 - c\,\mathbf{\Delta}$에 영점이 없어 $\mathbf{\Delta}$를 이것으로 나눌 수 있다는 데서 모순을 얻는다.
:::

:::hint
$z$와 $w$가 동치가 아니면 [[finitely-many-moebius-returns|콤팩트 집합과 다시 만나는 변환은 유한 개]]의 (2)로 두 점의 둘레에 서로 동치인 점이 없는 원판을 잡는다.
:::

:::hint
(4): $\mathsf{j}(z)$가 실수이면 $\mathsf{j}(-\overline{z}) = \mathsf{j}(z)$이다. $-\overline{z}$도 $\mathbf{F}$의 점이다.
:::

:::proof
**1의 증명.** 동치이면 $\mathsf{j}$ (1)에 의해 값이 같다. 거꾸로 $\mathsf{j}(z) = \mathsf{j}(w) = c$이고 $z$와 $w$가 동치가 아니라고 하자. [[finitely-many-moebius-returns|콤팩트 집합과 다시 만나는 변환은 유한 개]]의 (2)에 의해 양의 실수 $r$이 있어 $B(z, r)$와 $B(w, r)$는 $\mathfrak{H}$의 부분집합이고 앞 원판의 점과 뒤 원판의 점은 동치가 아니다. $\mathfrak{H}$는 영역이고 $\mathsf{j}$는 상수함수가 아닌 정칙함수이므로([[upper-half-plane|상반평면]]의 (1), $\mathsf{j}$ (1), (5)) [[open-mapping-theorem|정칙함수의 열린 사상 정리]]의 (3)의 (ii)에 의해 $\mathsf{j}(B(z, r))$와 $\mathsf{j}(B(w, r))$는 $c$를 원소로 갖는 열린집합이다. 두 집합의 교집합도 열린집합이므로([[open-sets-of-a-metric-space|거리공간의 열린집합의 성질]]) 양의 실수 $\varepsilon$이 있어 $B(c, \varepsilon)$은 두 집합 모두의 부분집합이다. $c$가 실수이면 $c' = c + \frac{\varepsilon}{2}\,i$로, 실수가 아니면 $c' = c$로 두자. $c'$은 실수가 아니고 $B(c, \varepsilon)$의 점이므로 $\mathsf{j}(z') = c' = \mathsf{j}(w')$인 $z' \in B(z, r)$와 $w' \in B(w, r)$가 있다. [[non-real-values-of-j|j 의 실수가 아닌 값]]의 (3)에 의해 $z'$과 $w'$은 동치이다. 이것은 $r$의 선택에 어긋난다.

**2의 증명.** $c$를 복소수라 하고 $g = \mathbf{E}_4^3 - c\,\mathbf{\Delta}$로 두자. $g \in \mathbf{M}_{12}$이고([[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (1)과 (2)) $\mathbf{E}_4(\infty) = 1$, $\mathbf{\Delta}(\infty) = 0$이므로([[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]의 (2)) $g(\infty) = 1$이다. 또 모든 $z$에서
$$
g(z) = \mathbf{\Delta}(z)\,(\mathsf{j}(z) - c)
$$
이다. $c$가 $\mathsf{j}$의 값이 아니라고 하자. $\mathbf{\Delta}$의 값은 $0$이 아니므로 $g$의 모든 값은 $0$이 아니다. $\operatorname{ord}_\infty(g) = 0 < 1 = \operatorname{ord}_\infty(\mathbf{\Delta})$이므로([[modular-discriminant|모듈러 판별식]]의 (2)) [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (4)의 (ii)에 의해 $\mathbf{\Delta}/g \in \mathbf{S}_0$이다. [[weight-zero-modular-forms-are-constant|무게 0 인 모듈러 형식은 상수]]의 (1)에 의해 $\mathbf{\Delta}/g$는 영함수이고, 따라서 $\mathbf{\Delta}$도 영함수이다. 이것은 모순이다. 그러므로 $\mathsf{j}(z) = c$인 $z \in \mathfrak{H}$가 있고, [[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]]의 (2)와 $\mathsf{j}$ (1)에 의해 $z$와 동치인 $\mathbf{F}$의 점에서도 값이 $c$이다.

**3의 증명.** $\mathsf{j}$ (1)에 의해 한 궤도의 점에서 $\mathsf{j}$의 값은 모두 같으므로 함수가 정해진다. (1)에 의해 다른 궤도에는 다른 값이 대응하고, (2)에 의해 모든 복소수가 값이다.

**4의 증명.** 세 조건 가운데 하나가 성립하면 $\mathsf{j}(z)$는 실수이다($\mathsf{j}$ (4)). 거꾸로 $z \in \mathbf{F}$이고 $\mathsf{j}(z)$가 실수라 하자. $\mathsf{j}$ (4)에 의해 $\mathsf{j}(-\overline{z}) = \overline{\mathsf{j}(z)} = \mathsf{j}(z)$이므로 (1)에 의해 $-\overline{z}$와 $z$는 동치이다. $\operatorname{Re}(-\overline{z}) = -\operatorname{Re} z$이고 $|-\overline{z}| = |z|$이므로 $-\overline{z} \in \mathbf{F}$이다. $-\overline{z} = z$이면 $\operatorname{Re} z = 0$이다. $-\overline{z} \ne z$이면 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (3)에 의해 $|\operatorname{Re} z| = 1/2$이거나 $|z| = 1$이다.

**5의 증명.** $C_1$, $C_2$, $C_3$은 $\mathbf{F}$의 부분집합이고, 그 점에서 $\mathsf{j}$의 값은 (4)에 의해 실수이다. 점의 실수부를 보면 $C_1 \cap C_2 = \{i\}$, $C_2 \cap C_3 = \{\rho\}$, $C_1 \cap C_3 = \emptyset$이다.

*일대일이다.* $C = C_1 \cup C_2 \cup C_3$의 서로 다른 두 점 $z$, $w$에서 $\mathsf{j}(z) = \mathsf{j}(w)$라 하자. (1)에 의해 두 점은 동치이고, [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (3)에 의해 $w = -\overline{z}$이다. 그러면 $\operatorname{Re} w = -\operatorname{Re} z$인데 $C$의 점의 실수부는 모두 $0$ 이하이므로 $\operatorname{Re} z = \operatorname{Re} w = 0$이고, $w = -\overline{z} = z$가 되어 모순이다. 따라서 $\mathsf{j}$는 $C$에서 일대일이다.

*값을 모두 갖는다.* $\mathsf{j}$ (2)의 함수 $g_0(z) = q\,\mathsf{j}(z)$는 $g_0(\infty) = 1$이므로, 허수부가 충분히 큰 $z$에서 $|g_0(z) - 1| < 1$이고 따라서 $\operatorname{Re} g_0(z) > 0$이다. $z = it$이면 $q = \exp(-2\pi t) > 0$이고, $z = -\frac{1}{2} + it$이면 $q = -\exp(-2\pi t) < 0$이다. 두 경우 모두 $\mathsf{j}(z)$와 $q$가 실수이므로 $g_0(z)$도 실수이고, $t$가 충분히 크면 $g_0(z) > 0$이다. 그러므로 $t$가 충분히 크면 $\mathsf{j}(it) > 0$이고 $\mathsf{j}(-\frac{1}{2} + it) < 0$이다. $\mathsf{j}$ (5)에 의해 이 두 값의 절댓값은 $t$가 커질 때 얼마든지 커진다.

$t$에서의 값이 $\mathsf{j}(it)$인 실함수는 연속이고 $t = 1$에서 $1728$이므로, [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $1728$ 이상인 모든 실수를 $t \ge 1$에서 값으로 갖는다. $t$에서의 값이 $\mathsf{j}(-\frac{1}{2} + it)$인 실함수는 연속이고 $t = \sqrt{3}/2$에서 $\mathsf{j}(\rho) = 0$이므로 $0$ 이하인 모든 실수를 값으로 갖는다. $x$에서의 값이 $\mathsf{j}(-x + \sqrt{1 - x^2}\,i)$인 실함수는 제곱근 함수가 연속이므로([[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (2)) 연속이고 $x = 0$에서 $1728$, $x = 1/2$에서 $\mathsf{j}(\rho) = 0$이므로 $0$ 이상 $1728$ 이하인 모든 실수를 값으로 갖는다.

*다른 값은 갖지 않는다.* $1728$ 이상인 실수, $0$ 이상 $1728$ 이하인 실수, $0$ 이하인 실수 전체의 집합을 차례로 $J_1$, $J_2$, $J_3$이라 하자. $z \in C_1$이고 $v = \mathsf{j}(z) \notin J_1$이라 하자. $v < 1728$이므로 $v \in J_2 \cup J_3$이고, 방금 보인 것에 의해 $\mathsf{j}(w) = v$인 $w \in C_2 \cup C_3$이 있다. $\mathsf{j}$는 $C$에서 일대일이므로 $w = z$이고, $z \in C_1 \cap (C_2 \cup C_3) = \{i\}$이다. 그러면 $v = \mathsf{j}(i) = 1728$이 되어 모순이다. $C_2$와 $C_3$에서도 같다. $z \in C_2$이고 $v \notin J_2$이면 $v$는 $C_1 \cup C_3$의 점에서의 값이므로 $z \in \{i, \rho\}$이고 $v \in \{1728, 0\}$이 되어 모순이다. $z \in C_3$이고 $v \notin J_3$이면 $v$는 $C_1 \cup C_2$의 점에서의 값이므로 $z = \rho$이고 $v = 0$이 되어 모순이다.
:::

## 예시와 반례

:::example[$\mathsf{j}$의 값이 $1000$인 점]
$0 < 1000 < 1728$이므로 (5)에 의해 $\mathsf{j}(z) = 1000$인 점이 $C_2$에 정확히 하나 있습니다. 그 점은 $|z| = 1$이고 $-\frac{1}{2} < \operatorname{Re} z < 0$입니다. $\mathbf{F}$에는 하나 더 있습니다. $-\overline{z}$는 $z$를 허수축에 대해 뒤집은 점이고 $\mathsf{j}(-\overline{z}) = \mathsf{j}(z)$이기 때문입니다. [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (3)에 의해 $\mathbf{F}$에 있는 그런 점은 이 둘뿐입니다.
:::

:::counterexample[$\mathbf{F}$에서 $\mathbb{C}$로의 함수로 보기]
$\mathsf{j}$를 $\mathbf{F}$로 제한하면 전사이지만 일대일은 아닙니다. $\rho \ne \rho + 1$인데 $\mathsf{j}(\rho) = \mathsf{j}(\rho + 1) = 0$입니다. (3)의 전단사는 점의 집합이 아니라 궤도의 집합에서 나갑니다.
:::

## 확인 질문

:::check[$2i$와 $\frac{i}{2}$는 동치인가? $2i$와 $3i$는?]
$-1/(2i) = \frac{i}{2}$이므로 앞의 둘은 동치입니다. $2i$와 $3i$는 $C_1$의 서로 다른 두 점이므로 (5)에 의해 $\mathsf{j}$의 값이 다르고, 따라서 (1)에 의해 동치가 아닙니다.
:::

:::check[정칙함수 $f : \mathfrak{H} \to \mathbb{C}$가 모든 $\gamma \in SL_2(\mathbb{Z})$에서 $f(\gamma \cdot z) = f(z)$이면, $f(z)$는 $\mathsf{j}(z)$의 값만으로 정해지는가?]
그렇습니다. $\mathsf{j}(z) = \mathsf{j}(w)$이면 (1)에 의해 $z$와 $w$는 동치이고, 그러면 $f(z) = f(w)$입니다. 곧 $f = \varphi \circ \mathsf{j}$인 함수 $\varphi : \mathbb{C} \to \mathbb{C}$가 있고 (2)에 의해 하나뿐입니다. $\varphi$가 다항함수인 것은 $f$에 조건이 더 있을 때이고, 그것이 [[invariant-functions-are-polynomials-in-j|불변인 정칙함수와 j 의 다항식]]입니다.
:::
