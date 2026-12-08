---
title: 고립 특이점
title_en: Isolated Singularities
aliases: [고립 특이점, 제거가능 특이점, 극, 진성 특이점, 채운 함수, isolated singularity, removable singularity, pole, essential singularity]
kind: definition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "열린집합에서 한 점을 뺀 집합 위의 정칙함수에 대해 그 점을 고립 특이점이라 하고, 그 점에서 값을 정해 정칙함수로 채울 수 있으면 제거가능 특이점, 채울 수 없지만 그 점까지의 거리의 거듭제곱을 곱하면 채울 수 있으면 극, 둘 다 아니면 진성 특이점이라 한다. 채운 함수가 하나뿐이라는 것, 제거가능·극·진성의 구별은 그 점 둘레의 작은 원판에서만 정해진다는 것, 유한 개의 점을 뺀 집합에서도 각 점이 고립 특이점이라는 것을 증명한다."
requires: [set-operations, function, adding-or-removing-an-element, finite-set, subset-of-finite-set, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, open-ball, open-ball-is-open, open-set-in-metric-space, open-sets-of-a-metric-space, metric-space-is-hausdorff, complex-plane-as-metric-space, continuous-map, continuity-of-complex-operations, limit-of-complex-function, complex-derivative, complex-derivative-rules, complex-exponential-function, addition-law-of-complex-exponential, derivative-of-complex-exponential, complex-exponential-is-onto, principal-logarithm]
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.2절 Isolated singularities, 5.2.1 소절, Definition 5.2.1 (p.124) 과 그 뒤 문단 (p.125); Corollary 5.2.3 (p.126)"
    checked: original
    note: "출처 Definition 5.2.1(p.124)은 열린집합 U 와 p ∈ U, 정칙함수 f : U ∖ {p} → ℂ 에 대해 p 를 고립 특이점이라 하고, U ∖ {p} 에서 f 와 같은 정칙함수 F : U → ℂ 가 있으면 removable, ℂ∞ 에서 lim_{z→p} f(z) = ∞ 이면 pole, 둘 다 아니면 essential 이라 정의한다. 이 사이트는 ∞ 로의 극한을 쓰지 않으므로 극을 '제거가능 특이점이 아니고 어떤 자연수 m 에서 (z − a)^m f 가 제거가능 특이점을 갖는 것'으로 정의한다. 이것은 출처 Corollary 5.2.3(p.126)의 (i)(ii)가 출처의 정의와 같다고 보이는 꼴이고, 출처의 정의와 같은 뜻이라는 것은 이 강의의 '극 근처에서의 발산'이 ∞ 를 쓰지 않는 꼴로 진술한다. 출처는 이 정의 뒤 문단(p.125)에서 극의 예로 1/z 를, 진성 특이점의 예로 e^{1/z} 를 든다. 예시 '중심에서 정의되지 않는 1/z' 는 출처의 앞의 예와 같은 대상이다. 출처는 같은 문단에서 고립 특이점을 '구멍 뚫린 근방 Δ_r(p) ∖ {p} 에서 정의되고 정칙인 것'으로 다시 말한다. (5)의 국소성은 그렇게 원판으로 줄여도 세 경우의 구별이 같다는 것이다. 출처는 채운 함수를 'the extended function'(p.126)이라 부른다."
  - ref: beck-first-course-complex-analysis
    loc: "Classification of Singularities 절, source/sec_classificationsingul.ptx:1–110"
    checked: original
    note: "출처는 구멍 뚫린 원판 D′[z₀, R] = {z ∈ ℂ : 0 < |z − z₀| < R} 를 정의하고(14–23줄), f 가 어떤 R > 0 에서 D′[z₀, R] 위에서 정칙이고 z₀ 에서는 정칙이 아니면 z₀ 를 고립 특이점이라 하며, D[z₀, R] 위의 정칙함수 g 로 D′[z₀, R] 에서 f = g 이면 removable, lim |f(z)| = ∞ 이면 pole, 둘 다 아니면 essential 이라 정의한다(27–60줄). 이 사이트는 f 의 정의역을 G − {a} 로 두므로 'z₀ 에서는 정칙이 아니다'를 조건에 넣지 않는다. 출처는 구멍 뚫린 원판 위에서만 정의하는데, 이 사이트의 (5)는 G − {a} 위의 정의가 원판 위의 정의와 같은 구별을 준다는 것이다. 이 사이트는 구멍 뚫린 원판에 기호를 두지 않고 B(a, r) − {a} 로 쓴다. 출처는 절 첫머리(1–13줄)에서 (exp(z) − 1)/z, 1/z⁴, exp(1/z) 의 0 에서의 차이를 묻고, 첫째 예(61–80줄)에서 (exp(z) − 1)/z 와 0 밖에서 같은 정함수를 거듭제곱급수로 만들어 0 이 제거가능 특이점임을 보이며, 셋째 예(100–110줄)에서 1/z⁴ 가 0 에서 극을 갖는다는 것을 |f| 의 극한으로 보인다. 예시 '약분으로 메워지는 구멍' 은 채우는 함수를 직접 보인다는 점에서 첫째 예와 같은 발상이고, 예시 '중심에서 정의되지 않는 1/z' 는 셋째 예와 같은 종류의 함수를 이 사이트의 정의로 다룬다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수와 $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]]의 것이다. $\mathbb{C}$의 거리와 위상, 열린 공 $B(c, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합과 닫힌집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 복소함수, 집적점, 수렴, 극한 $\lim_{z \to a}$는 [[limit-of-complex-function|복소함수의 극한]]의 것이고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 복소 미분가능, "열린집합에서 정칙", 정칙함수는 [[complex-derivative|복소 미분]]의 것이고, 함수의 합, 차, 곱, 상수배는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 것이다. 함수의 제한 $f|_A$는 [[adding-or-removing-an-element]]의 것이고, 유한집합은 [[finite-set]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $a \in G$이다. 아래 (1)에 의해 $G - \{a\}$는 열린집합이다.

**고립 특이점.** $f : G - \{a\} \to \mathbb{C}$가 정칙함수일 때, $f$는 $a$를 **고립 특이점**(isolated singularity)으로 갖는다고 하고, $a$를 $f$의 고립 특이점이라 한다. 이때 $G$는 $f$의 정의역에 $a$를 더한 집합이므로 $f$와 $a$로 정해진다.

**거듭제곱을 곱한 함수.** $f : G - \{a\} \to \mathbb{C}$가 함수이고 $k$가 $0$ 이상인 정수일 때, $z \in G - \{a\}$에서의 값이 $(z - a)^k f(z)$인 함수 $G - \{a\} \to \mathbb{C}$를 $(z - a)^k f$로 쓴다. 기호 안의 $z$는 이름일 뿐이다. $k = 0$이면 $(z - a)^0 f = f$이다.

**제거가능 특이점, 극, 진성 특이점.** $a$가 $f$의 고립 특이점이라 하자.

- $a$가 $f$의 **제거가능 특이점**(removable singularity)이라는 것은 정확히, $G - \{a\}$의 모든 $z$에서 $F(z) = f(z)$인 정칙함수 $F : G \to \mathbb{C}$가 있을 때이다. 아래 (3)에 의해 그런 $F$는 하나뿐이고, 이것을 $f$를 $a$에서 **채운 함수**라 한다.
- $a$가 $f$의 **극**(pole)이라는 것은 정확히, $a$가 $f$의 제거가능 특이점이 아니고, 어떤 자연수 $m$에 대하여 $a$가 $(z - a)^m f$의 제거가능 특이점일 때이다. 아래 (2)에 의해 $(z - a)^m f$는 정칙함수이므로 $a$는 그 고립 특이점이다.
- $a$가 $f$의 **진성 특이점**(essential singularity)이라는 것은 정확히, $a$가 $f$의 제거가능 특이점도 아니고 극도 아닐 때이다.

따라서 $f$의 고립 특이점은 제거가능 특이점, 극, 진성 특이점 가운데 정확히 하나이다.

다음이 성립한다.

1. (열린집합과 집적점) $G - \{a\}$는 $(\mathbb{C}, d)$의 열린집합이고, $a$는 $G$의 집적점이며 $G - \{a\}$의 집적점이다.
2. (거듭제곱을 곱한 함수) $0$ 이상인 정수 $k$에 대하여 $z$에서의 값이 $(z - a)^k$인 함수 $\mathbb{C} \to \mathbb{C}$는 정칙함수이고, 그 열린집합으로의 제한도 정칙함수이다. $f : G - \{a\} \to \mathbb{C}$가 정칙함수이면 $(z - a)^k f$는 정칙함수이다. 또 $0$ 이상인 정수 $j$에서 $(z - a)^j \bigl((z - a)^k f\bigr) = (z - a)^{j+k} f$이다.
3. (채운 함수는 하나)
   - (i) $F_1$, $F_2 : G \to \mathbb{C}$가 $a$에서 연속이고 $G - \{a\}$의 모든 $z$에서 $F_1(z) = F_2(z)$이면 $F_1 = F_2$이다.
   - (ii) $a$가 $f$의 제거가능 특이점이면 $f$를 $a$에서 채운 함수 $F$는 하나뿐이고, $f$는 $a$에서 $F(a)$로 수렴한다. 곧 $F(a) = \lim_{z \to a} f(z)$이다.
4. (정칙함수의 제한과 연산)
   - (i) $F : G \to \mathbb{C}$가 정칙함수이면 $a$는 제한 $F|_{G - \{a\}}$의 제거가능 특이점이고, 채운 함수는 $F$이다.
   - (ii) $a$가 정칙함수 $f$, $g : G - \{a\} \to \mathbb{C}$의 제거가능 특이점이고 채운 함수가 각각 $F$, $H$이면, $c \in \mathbb{C}$에 대하여 $a$는 $f + g$, $f - g$, $cf$, $fg$의 제거가능 특이점이고 채운 함수는 각각 $F + H$, $F - H$, $cF$, $FH$이다.
   - (iii) $a$가 $f$의 제거가능 특이점이고 채운 함수가 $F$이면, $0$ 이상인 모든 정수 $k$에서 $a$는 $(z - a)^k f$의 제거가능 특이점이고, 채운 함수는 $z \in G$에서의 값이 $(z - a)^k F(z)$인 함수이다.
5. (**국소성**) $f$가 $a$를 고립 특이점으로 갖고, $U$가 열린집합이며 $a \in U \subseteq G$라 하자. $f_U = f|_{U - \{a\}}$로 두면 $a$는 $f_U$의 고립 특이점이고 다음이 성립한다.
   - (i) $0$ 이상인 모든 정수 $k$에서, $a$가 $(z - a)^k f$의 제거가능 특이점인 것은 정확히 $a$가 $(z - a)^k f_U$의 제거가능 특이점일 때이다. 특히($k = 0$) $a$가 $f$의 제거가능 특이점인 것은 정확히 $f_U$의 제거가능 특이점일 때이다.
   - (ii) $a$가 $f$의 극인 것은 정확히 $f_U$의 극일 때이고, $f$의 진성 특이점인 것은 정확히 $f_U$의 진성 특이점일 때이다.
   - (iii) (가까이에서 같은 두 함수) $G'$이 열린집합이고 $a \in G'$이며 $g : G' - \{a\} \to \mathbb{C}$가 정칙함수라 하자. 어떤 실수 $r > 0$에서 $B(a, r) \subseteq G \cap G'$이고 $0 < |z - a| < r$인 모든 복소수 $z$에서 $f(z) = g(z)$이면, $0$ 이상인 모든 정수 $k$에서 $a$가 $(z - a)^k f$의 제거가능 특이점인 것은 정확히 $(z - a)^k g$의 제거가능 특이점일 때이고, $a$가 $f$의 극인 것은 정확히 $g$의 극일 때이며, $f$의 진성 특이점인 것은 정확히 $g$의 진성 특이점일 때이다.
6. (유한 개의 점) $Z \subseteq G$가 유한집합이고 $f : G - Z \to \mathbb{C}$가 정칙함수라 하자. $G - Z$는 열린집합이다. $z_0 \in Z$이면 $G_0 = G - (Z - \{z_0\})$는 $z_0$을 원소로 갖는 열린집합이고 $G_0 - \{z_0\} = G - Z$이다. 따라서 $Z$의 모든 점 $z_0$은 $f$의 고립 특이점이다(위 정의에서 $G$를 $G_0$으로, $a$를 $z_0$으로 둔 것).
:::

:::english
Complex numbers and $\operatorname{Re}$, $\operatorname{Im}$, $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the map $\iota$ and the convention of writing real numbers in place of complex numbers are those of the entry on the field of complex numbers; the modulus is that of the entry on the modulus; powers are those of the entry on powers of a complex number. The metric and topology of $\mathbb{C}$ and open balls $B(c, r)$ are those of the entry on the metric of the complex plane, and open and closed sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Complex functions, cluster points, convergence and limits $\lim_{z \to a}$ are those of the entry on limits of complex functions, and continuity is that of the entry on continuous maps. Complex differentiability, "holomorphic on an open set" and holomorphic functions are those of the entry on the complex derivative, and sums, differences, products and scalar multiples of functions are those of the entry on continuity of complex operations. Restrictions $f|_A$ are those of the entry on adding or removing an element, and finite sets are those of the entry on finite sets.

Below, $G$ is an open set of $(\mathbb{C}, d)$ and $a \in G$. By (1) below, $G - \{a\}$ is an open set.

**Isolated singularity.** When $f : G - \{a\} \to \mathbb{C}$ is a holomorphic function, we say that $f$ has $a$ as an **isolated singularity**, and call $a$ an isolated singularity of $f$. Here $G$ is the domain of $f$ with $a$ added, so it is determined by $f$ and $a$.

**Functions multiplied by a power.** When $f : G - \{a\} \to \mathbb{C}$ is a function and $k$ is an integer with $k \ge 0$, we write $(z - a)^k f$ for the function $G - \{a\} \to \mathbb{C}$ whose value at $z \in G - \{a\}$ is $(z - a)^k f(z)$. The $z$ in the notation is only a name. For $k = 0$, $(z - a)^0 f = f$.

**Removable singularities, poles, essential singularities.** Let $a$ be an isolated singularity of $f$.

- $a$ is a **removable singularity** of $f$ exactly when there is a holomorphic function $F : G \to \mathbb{C}$ with $F(z) = f(z)$ for all $z$ in $G - \{a\}$. By (3) below such an $F$ is unique, and it is called the **filled function** of $f$ at $a$.
- $a$ is a **pole** of $f$ exactly when $a$ is not a removable singularity of $f$ and, for some natural number $m$, $a$ is a removable singularity of $(z - a)^m f$. By (2) below $(z - a)^m f$ is a holomorphic function, so $a$ is an isolated singularity of it.
- $a$ is an **essential singularity** of $f$ exactly when $a$ is neither a removable singularity nor a pole of $f$.

Hence an isolated singularity of $f$ is exactly one of a removable singularity, a pole and an essential singularity.

The following hold.

1. (Open set and cluster point) $G - \{a\}$ is an open set of $(\mathbb{C}, d)$, and $a$ is a cluster point of $G$ and of $G - \{a\}$.
2. (Functions multiplied by a power) For an integer $k \ge 0$, the function $\mathbb{C} \to \mathbb{C}$ whose value at $z$ is $(z - a)^k$ is a holomorphic function, and so is its restriction to any open set. If $f : G - \{a\} \to \mathbb{C}$ is a holomorphic function, then $(z - a)^k f$ is a holomorphic function. Moreover $(z - a)^j \bigl((z - a)^k f\bigr) = (z - a)^{j+k} f$ for every integer $j \ge 0$.
3. (The filled function is unique)
   - (i) If $F_1$, $F_2 : G \to \mathbb{C}$ are continuous at $a$ and $F_1(z) = F_2(z)$ for all $z$ in $G - \{a\}$, then $F_1 = F_2$.
   - (ii) If $a$ is a removable singularity of $f$, then the filled function $F$ of $f$ at $a$ is unique and $f$ converges to $F(a)$ at $a$. That is, $F(a) = \lim_{z \to a} f(z)$.
4. (Restrictions of holomorphic functions and operations)
   - (i) If $F : G \to \mathbb{C}$ is a holomorphic function, then $a$ is a removable singularity of the restriction $F|_{G - \{a\}}$, and the filled function is $F$.
   - (ii) If $a$ is a removable singularity of holomorphic functions $f$, $g : G - \{a\} \to \mathbb{C}$ with filled functions $F$, $H$ respectively, then for $c \in \mathbb{C}$, $a$ is a removable singularity of $f + g$, $f - g$, $cf$, $fg$, with filled functions $F + H$, $F - H$, $cF$, $FH$ respectively.
   - (iii) If $a$ is a removable singularity of $f$ with filled function $F$, then for every integer $k \ge 0$, $a$ is a removable singularity of $(z - a)^k f$, and the filled function is the function whose value at $z \in G$ is $(z - a)^k F(z)$.
5. (**Locality**) Let $f$ have $a$ as an isolated singularity, and let $U$ be an open set with $a \in U \subseteq G$. Put $f_U = f|_{U - \{a\}}$. Then $a$ is an isolated singularity of $f_U$, and the following hold.
   - (i) For every integer $k \ge 0$, $a$ is a removable singularity of $(z - a)^k f$ exactly when $a$ is a removable singularity of $(z - a)^k f_U$. In particular ($k = 0$), $a$ is a removable singularity of $f$ exactly when it is a removable singularity of $f_U$.
   - (ii) $a$ is a pole of $f$ exactly when it is a pole of $f_U$, and an essential singularity of $f$ exactly when it is an essential singularity of $f_U$.
   - (iii) (Two functions equal nearby) Let $G'$ be an open set with $a \in G'$ and $g : G' - \{a\} \to \mathbb{C}$ a holomorphic function. If for some real $r > 0$ we have $B(a, r) \subseteq G \cap G'$ and $f(z) = g(z)$ for all complex $z$ with $0 < |z - a| < r$, then for every integer $k \ge 0$, $a$ is a removable singularity of $(z - a)^k f$ exactly when it is a removable singularity of $(z - a)^k g$; $a$ is a pole of $f$ exactly when it is a pole of $g$; and $a$ is an essential singularity of $f$ exactly when it is an essential singularity of $g$.
6. (Finitely many points) Let $Z \subseteq G$ be a finite set and $f : G - Z \to \mathbb{C}$ a holomorphic function. Then $G - Z$ is an open set. If $z_0 \in Z$, then $G_0 = G - (Z - \{z_0\})$ is an open set having $z_0$ as an element, and $G_0 - \{z_0\} = G - Z$. Hence every point $z_0$ of $Z$ is an isolated singularity of $f$ (the definition above with $G$ replaced by $G_0$ and $a$ by $z_0$).
:::

## 직관

정칙함수가 한 점 $a$에서만 정의되지 않는 경우를 생각합니다. 이유는 여러 가지입니다. 식에서 분모가 $0$이 되거나, 지수 안에 $1/(z - a)$가 들어 있거나, 처음부터 그 점을 빼고 정의했을 수 있습니다. 그 점 둘레의 함수의 모습은 세 가지로 나뉩니다. 값 하나를 정해 넣으면 구멍이 메워지는 경우(제거가능), 메워지지는 않지만 $(z - a)^m$을 곱하면 메워지는 경우(극), 어떤 거듭제곱을 곱해도 메워지지 않는 경우(진성)입니다.

비유하면 길에 난 구덩이입니다. 흙 한 삽으로 메워지는 작은 구덩이가 제거가능 특이점이고, 어떤 정해진 깊이까지 파인 구덩이가 극이며, 바닥을 알 수 없는 구덩이가 진성 특이점입니다. 비유에서 "깊이"는 몇 번째 거듭제곱을 곱해야 메워지는지에 해당합니다. 그 수 가운데 가장 작은 것은 극의 위수라는 이름으로 다음 항목들이 다룹니다.

(5)의 국소성은 세 경우의 구별이 $a$ 둘레의 아무리 작은 원판에서도 같다는 것입니다. 정칙인지는 점마다 그 둘레에서만 따지면 되기 때문입니다. 그래서 $G$ 전체가 아니라 $a$를 중심으로 하는 작은 원판에서만 판정해도 됩니다.

## 증명

:::idea
모두 정의를 풀어 쓰면 나옵니다. 중심은 (5)의 ⇐ 방향으로, $U$ 위에서 채운 함수와 $G - \{a\}$ 위의 함수를 이어 붙여 $G$ 위의 함수를 만들고, 정칙인지를 두 열린집합에서 따로 봅니다.
:::

:::hint
(5)의 ⇐ 방향에서는 $G = U \cup (G - \{a\})$이고 두 집합이 모두 열린집합이라는 것을 씁니다.
:::

:::proof
**(1)** [[open-set-in-metric-space]]의 (5)에 의해 $\{a\}$는 닫힌집합이므로 $\mathbb{C} - \{a\}$는 열린집합이고, $G - \{a\} = G \cap (\mathbb{C} - \{a\})$는 [[open-sets-of-a-metric-space|거리공간의 열린집합]]의 (3)에 의해 열린집합입니다. $G$가 열린집합이므로 $B(a, r) \subseteq G$인 실수 $r > 0$이 있고, [[limit-of-complex-function|복소함수의 극한]]의 (1)의 (ii)에 의해 $a$는 $G$의 집적점이며 $G - \{a\}$의 집적점입니다.

**(2)** $z$에서의 값이 $z - a$인 함수 $\mathbb{C} \to \mathbb{C}$는 [[complex-derivative|복소 미분]]의 (5)에 의해 정칙이고, $z$에서의 값이 $z^k$인 함수는 [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (i)에 의해 정칙이므로($k = 0$이면 상수함수 $1$), 연쇄법칙(복소 미분의 법칙의 (5))에 의해 $z$에서의 값이 $(z - a)^k$인 함수 $\mathbb{C} \to \mathbb{C}$는 정칙입니다. 그 열린집합으로의 제한은 복소 미분의 (4)의 (i)에 의해 정칙이고, 특히 $G - \{a\}$로의 제한이 그렇으므로 곱의 법칙(복소 미분의 법칙의 (2))에 의해 $(z - a)^k f$는 정칙함수입니다. $k = 0$이면 $(z - a)^0 = 1$이므로 $(z - a)^0 f = f$입니다. 마지막 등식은 $z \in G - \{a\}$에서 $(z - a)^j (z - a)^k = (z - a)^{j+k}$이라는 것([[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (i))입니다.

**(3)** (i) (1)에 의해 $a$는 $G$의 집적점이므로, [[limit-of-complex-function|복소함수의 극한]]의 (11)의 (i)에 의해 $F_1$은 $a$에서 $F_1(a)$로, $F_2$는 $a$에서 $F_2(a)$로 수렴합니다. 극한의 (6)의 (i)에 의해 $a$와 다른 $G$의 모든 점에서 $F_1 = F_2$이므로 $F_1$도 $a$에서 $F_2(a)$로 수렴하고, 극한의 (3)(유일성)에 의해 $F_1(a) = F_2(a)$입니다. 따라서 $G$의 모든 점에서 $F_1 = F_2$입니다.

(ii) $F$와 $\tilde F$가 둘 다 $f$를 $a$에서 채운 함수이면 둘 다 정칙이라서 $a$에서 연속이고([[complex-derivative|복소 미분]]의 (3)) $G - \{a\}$에서 $f$와 같으므로, (i)에 의해 $F = \tilde F$입니다. 또 복소 미분의 (3)에 의해 제한 $F|_{G - \{a\}} = f$는 $a$에서 $F(a)$로 수렴합니다.

**(4)** (i) 정의 그대로 $F$가 채웁니다. (ii) [[complex-derivative-rules|복소 미분의 법칙]]의 (1), (2)에 의해 $F + H$, $F - H$, $cF$, $FH$는 $G$ 위의 정칙함수이고, $G - \{a\}$에서 각각 $f + g$, $f - g$, $cf$, $fg$와 같습니다. 이 네 함수는 같은 법칙과 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 정칙함수이므로 $a$는 그 고립 특이점이고, 앞의 네 함수가 채웁니다. (iii) (2)에 의해 $z$에서의 값이 $(z - a)^k$인 함수 $G \to \mathbb{C}$는 정칙이므로 곱의 법칙에 의해 $z$에서의 값이 $(z - a)^k F(z)$인 함수 $G \to \mathbb{C}$는 정칙이고, $G - \{a\}$에서 $(z - a)^k f$와 같습니다.

**(5)** $U - \{a\}$는 (1)에 의해 열린집합이고 $f_U$는 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 정칙이므로 $a$는 $f_U$의 고립 특이점입니다. 또 $U - \{a\}$에서 $(z - a)^k f_U$와 $(z - a)^k f$는 같은 값을 가지므로 $(z - a)^k f_U = \bigl((z - a)^k f\bigr)|_{U - \{a\}}$입니다.

(i) ⇒ 방향. $(z - a)^k f$를 채운 함수를 $F$라 하면 $F|_U$는 복소 미분의 (4)의 (i)에 의해 정칙이고 $U - \{a\}$에서 $(z - a)^k f_U$와 같습니다.

⇐ 방향. $(z - a)^k f_U$를 $a$에서 채운 함수를 $H : U \to \mathbb{C}$라 합시다. $F : G \to \mathbb{C}$를 $F(a) = H(a)$로, $z \in G - \{a\}$에서 $F(z) = (z - a)^k f(z)$로 정합니다. $U - \{a\}$에서 $H(z) = (z - a)^k f(z) = F(z)$이므로 $F|_U = H$는 정칙이고, $F|_{G - \{a\}} = (z - a)^k f$는 (2)에 의해 정칙입니다. $U$와 $G - \{a\}$는 열린집합이고 $G = U \cup (G - \{a\})$이므로($a \in U$) 복소 미분의 (4)의 (ii)에 의해 $F$는 정칙함수이고, $G - \{a\}$에서 $(z - a)^k f$와 같습니다.

(ii) $a$가 $f$의 극이라는 것은 "$a$가 $(z - a)^0 f$의 제거가능 특이점이 아니고, 어떤 자연수 $m$에서 $(z - a)^m f$의 제거가능 특이점이다"이고, (i)에 의해 각 부분이 $f_U$에 대한 같은 문장과 같습니다. 진성 특이점은 제거가능 특이점도 극도 아닌 것이므로 (i)과 방금 본 것에서 나옵니다.

(iii) $U = B(a, r)$로 두면 $U$는 열린집합이고([[open-ball-is-open|열린 공은 열린집합]]의 (1)) $a \in U \subseteq G \cap G'$이며, $U - \{a\}$에서 $f$와 $g$가 같으므로 $f_U = g|_{U - \{a\}}$입니다. (i)과 (ii)를 $f$와 $U$에, 또 $g$와 $U$($G'$을 $G$ 자리에 둔 것)에 쓰면, $f$에 대한 각 문장과 $g$에 대한 같은 문장이 둘 다 $f_U$에 대한 같은 문장과 같습니다.

**(6)** [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간]]의 (2)에 의해 유한집합 $Z$는 닫힌집합이므로 $G - Z = G \cap (\mathbb{C} - Z)$는 [[open-sets-of-a-metric-space|거리공간의 열린집합]]의 (3)에 의해 열린집합입니다. [[subset-of-finite-set]]의 (1)에 의해 $Z - \{z_0\}$도 유한집합이므로 같은 까닭으로 $G_0$은 열린집합입니다. $z_0 \in G$이고 $z_0 \notin Z - \{z_0\}$이므로 $z_0 \in G_0$입니다. 또 $z \in G_0 - \{z_0\}$인 것은 정확히 $z \in G$이고 $z \notin Z - \{z_0\}$이고 $z \ne z_0$일 때, 곧 $z \in G$이고 $z \notin Z$일 때이므로 $G_0 - \{z_0\} = G - Z$입니다.
:::

## 예시와 반례

:::example[중심에서 정의되지 않는 1/z]
$G = \mathbb{C}$, $a = 0$으로 두고 $f : \mathbb{C} - \{0\} \to \mathbb{C}$를 $f(z) = 1/z$로 정합시다. [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (ii)에 의해 $f$는 정칙함수이므로 $0$은 $f$의 고립 특이점입니다.

$(z - 0)^1 f$는 $\mathbb{C} - \{0\}$에서 값이 $z \cdot z^{-1} = 1$인 함수이므로, 값이 $1$인 상수함수 $\mathbb{C} \to \mathbb{C}$([[complex-derivative|복소 미분]]의 (5)에 의해 정칙함수)가 그것을 채웁니다. 한편 $0$이 $f$의 제거가능 특이점이라면 채운 함수 $F$가 있고, $z$에서의 값이 $z F(z)$인 함수와 값이 $1$인 상수함수는 둘 다 $\mathbb{C}$ 위의 정칙함수라 연속이며([[complex-derivative|복소 미분]]의 (3)) $\mathbb{C} - \{0\}$에서 같습니다. (3)의 (i)에 의해 $0$에서도 같아야 하므로 $0 \cdot F(0) = 1$인데, 이것은 거짓입니다. 따라서 $0$은 $f$의 제거가능 특이점이 아니고, $m = 1$에서 정의의 조건이 성립하므로 $f$의 극입니다.
:::

:::example[약분으로 메워지는 구멍]
$G = B(0, 2\pi)$, $a = 0$으로 두고 $z \in G - \{0\}$에서 $f(z) = (\exp(2z) - 1)/(\exp(z) - 1)$로 정합시다. 분모가 $0$이 아니라는 것부터 봅니다. $\exp(z) = 1 = \exp(0)$이면([[complex-exponential-function]]의 (3)) [[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)에 의해 어떤 정수 $k$에서 $z = 2\pi i k$이고, $k \ne 0$이면 $|z| = 2\pi |k| \ge 2\pi$이므로 $z \notin G$입니다. 따라서 $z \in G - \{0\}$이면 $\exp(z) \ne 1$입니다.

[[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해 $\exp(2z) = \exp(z)^2$이므로 $\exp(2z) - 1 = (\exp(z) - 1)(\exp(z) + 1)$이고, $z \in G - \{0\}$에서 $f(z) = \exp(z) + 1$입니다. $z$에서의 값이 $\exp(z) + 1$인 함수 $G \to \mathbb{C}$는 [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1), [[complex-derivative|복소 미분]]의 (4)의 (i)과 (5), [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 정칙함수입니다. 그래서 $f$는 정칙함수이고 $0$은 그 제거가능 특이점이며, 채운 함수의 $0$에서의 값은 $\exp(0) + 1 = 2$입니다.
:::

:::counterexample[원점과 주 로그]
[[principal-logarithm|주 로그]]의 $\operatorname{Log}$는 $\Omega = \mathbb{C} - \{\iota(t) : t \in \mathbb{R},\ t \le 0\}$ 위의 정칙함수이고 $0 \notin \Omega$입니다. 그러나 $0$은 $\operatorname{Log}$의 고립 특이점이 아닙니다. 그렇다면 정의에 의해 $G - \{0\} = \Omega$인 열린집합 $G \ni 0$이 있어야 하고, 그러면 $G = \Omega \cup \{0\}$입니다. 그런데 어떤 실수 $r > 0$을 잡아도, $0 = \iota(0)$이므로 [[complex-plane-as-metric-space|복소평면의 거리]]의 (6)에 의해 $d(\iota(-r/2), 0) = r/2 < r$이어서 $\iota(-r/2) \in B(0, r)$입니다. 한편 $-r/2 \le 0$이므로 $\iota(-r/2) \notin \Omega$이고, $-r/2 \ne 0$이고 $\iota$가 단사이므로 $\iota(-r/2) \ne 0$입니다. 따라서 $B(0, r) \subseteq \Omega \cup \{0\}$인 $r > 0$은 없고 $\Omega \cup \{0\}$은 열린집합이 아닙니다. 곧 정의역 밖의 점이라도, 그 점 둘레의 어떤 구멍 뚫린 원판 전체에서도 함수가 정의되어 있지 않으면 고립 특이점이 아닙니다.
:::

## 확인 질문

:::check[$a$가 $(z - a)^k f$의 제거가능 특이점이면 $a$는 $(z - a)^{k+1} f$의 제거가능 특이점이기도 한가?]
그렇습니다. 채운 함수를 $F$라 하면 (4)의 (iii)을 $(z - a)^k f$와 지수 $1$에 쓰면 $a$는 $(z - a)^1 \bigl((z - a)^k f\bigr)$의 제거가능 특이점이고, (2)에 의해 이 함수는 $(z - a)^{k+1} f$입니다. 채운 함수는 $z$에서의 값이 $(z - a) F(z)$인 함수입니다.
:::

:::check[정의역이 $\mathbb{C} - \{0, 1\}$이고 $z$에서의 값이 $1/(z(z - 1))$인 함수의 고립 특이점은 무엇인가?]
$0$과 $1$입니다. 이 함수는 [[complex-derivative-rules|복소 미분의 법칙]]의 (2), (3)의 (iii), (4)의 (i)에 의해 $\mathbb{C} - \{0, 1\}$ 위의 정칙함수입니다(분모 $z(z - 1)$은 이 집합에서 $0$이 아닙니다). (6)을 $G = \mathbb{C}$, $Z = \{0, 1\}$로 쓰면 $0$은 $G_0 = \mathbb{C} - \{1\}$에서, $1$은 $G_0 = \mathbb{C} - \{0\}$에서 이 함수의 고립 특이점입니다. 정의역의 점은 정의에 의해 고립 특이점이 아닙니다.
:::
