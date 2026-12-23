---
title: 무게 0 인 모듈러 형식은 상수
title_en: Modular Forms of Weight 0 Are Constant
aliases: [무게 0 인 모듈러 형식, weight zero modular forms, level one weight zero]
kind: theorem
field: number-theory
msc: ["11"]
level: undergrad
summary: "상반평면에서 정칙이고 SL₂(ℤ) 의 작용으로 값이 바뀌지 않으며 허수부가 큰 곳에서 유계인 함수는 상수함수뿐이다. 따라서 무게가 같은 두 모듈러 형식에서 하나가 영점이 없고 ∞ 에서의 차수도 다른 것 이하이면, 두 형식은 서로의 상수배이다."
requires: [modular-form, products-of-modular-forms, q-expansion, operations-on-q-expansions, upper-half-plane, moebius-action-on-upper-half-plane, modular-group-is-a-free-product, fundamental-domain-of-sl2z, maximum-modulus-principle, compact-subsets-of-complex-plane, complex-derivative, dimension-over-a-field, span-and-independence-over-a-field]
proof: full
sources:
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/LevelOne/Basic.lean:39 (exists_one_half_le_im_and_norm_le), 78 (cuspFunction_eqOn_const_of_nonpos_wt), 107 (levelOne_weight_zero_const), 113 (levelOne_weight_zero_rank_one)"
    checked: original
    note: "(2)는 107 과 113 의 줄에 있다. 두 증명 모두 최대 절댓값 원리를 쓴다. 출처는 q 의 함수로 옮겨 |q| 가 exp(−π) 이하인 원판에서 최댓값을 찾고, 이 항목은 기본 영역에서 허수부가 Y 이하인 콤팩트한 부분에서 최댓값을 찾아 상반평면에서 원리를 쓴다. 출처는 무게가 음수인 경우도 함께 다룬다."
  - ref: cohen-introduction-modular-forms
    loc: "3.2절, Corollary 3.6 과 Corollary 3.7 의 뒤 문단, p.12"
    checked: original
    note: "출처는 (2)를 영점의 개수 공식(Theorem 3.5)에서 이끌어 낸다. Corollary 3.6 의 차원 공식에서 k = 0 인 경우이고, Corollary 3.7 의 뒤 문단이 M₀(Γ) = ℂ 라고 적는다. 이 항목은 그 공식을 쓰지 않는다."
  - ref: stein-modular-forms
    loc: "2.2절 Structure Theorem for Level 1 Modular Forms, Corollary 2.15, p.18; Theorem 2.17 의 증명, p.19"
    checked: original
    note: "Corollary 2.15 에서 k = 0 인 경우가 M₀ 의 기저가 1 이고 S₀ = 0 이라는 것, 곧 (1)과 (2)이다. 출처는 이것을 영점의 개수 공식에서 이끌어 낸다. Theorem 2.17 의 증명은 무게 0 인 몫 G₄³/G₆² 이 상수가 아니라는 것을 쓴다. G₆ 은 i 에서 0 이므로 이 몫은 (4)의 가정을 만족하지 않는다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Proposition 4, p.7"
    checked: original
    note: "차원의 표에서 k = 0 일 때 1 이라는 것이 (2)이다. 출처는 리만–로흐 정리를 쓰는 증명의 개요만 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{M}_k$와 $\mathbf{S}_k$는 [[modular-form]], 상반평면 $\mathfrak{H}$는 [[upper-half-plane]], 군 $SL_2(\mathbb{Z})$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 그 작용 $\gamma \cdot z$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]], "$\infty$에서 유계"는 [[q-expansion]], $\infty$에서의 차수 $\operatorname{ord}_\infty$는 [[operations-on-q-expansions]]의 것이다. 정칙함수는 [[complex-derivative|복소 미분]], $\dim_{\mathbb{C}}$는 [[dimension-over-a-field]]의 것이다.

다음이 성립한다.

1. $\mathbf{S}_0$의 원소는 영함수뿐이다.
2. $\mathbf{M}_0$은 상수함수 $\mathfrak{H} \to \mathbb{C}$ 전체의 집합이고 $\dim_{\mathbb{C}} \mathbf{M}_0 = 1$이다.
3. (함수의 말로) $f : \mathfrak{H} \to \mathbb{C}$가 정칙함수이고 $\infty$에서 유계이며, 모든 $z \in \mathfrak{H}$에서 $f(z + 1) = f(z)$이고 $f(-1/z) = f(z)$라 하자. 그러면 $f$는 상수함수이다. 특히 정칙이고 $\infty$에서 유계이며 모든 $\gamma \in SL_2(\mathbb{Z})$와 $z \in \mathfrak{H}$에서 $f(\gamma \cdot z) = f(z)$인 함수는 상수함수이다.
4. (무게가 같은 두 형식) $k$가 정수이고 $f$, $g \in \mathbf{M}_k$이며 $g$의 모든 값이 $0$이 아니라 하자. $f$가 영함수이거나 $\operatorname{ord}_\infty(g) \le \operatorname{ord}_\infty(f)$이면, $f = cg$인 복소수 $c$가 있다.
:::

:::english
$\mathbf{M}_k$ and $\mathbf{S}_k$ are those of the entry on modular forms and cusp forms; the upper half-plane $\mathfrak{H}$, the group $SL_2(\mathbb{Z})$, its action $\gamma \cdot z$, "bounded at infinity", and the order at infinity $\operatorname{ord}_\infty$ are those of the entries on the upper half-plane, on the modular group as a free product, on the action of $SL_2(\mathbb{Z})$ on the upper half-plane, on the $q$-expansion of a periodic function, and on operations on $q$-expansions. Holomorphic functions are those of the entry on complex differentiation, and $\dim_{\mathbb{C}}$ is that of the entry on dimension over a field.

The following hold.

1. The only element of $\mathbf{S}_0$ is the zero function.
2. $\mathbf{M}_0$ is the set of all constant functions $\mathfrak{H} \to \mathbb{C}$, and $\dim_{\mathbb{C}} \mathbf{M}_0 = 1$.
3. (In terms of functions) Let $f : \mathfrak{H} \to \mathbb{C}$ be holomorphic and bounded at infinity, with $f(z + 1) = f(z)$ and $f(-1/z) = f(z)$ for every $z \in \mathfrak{H}$. Then $f$ is a constant function. In particular, a function that is holomorphic, bounded at infinity, and satisfies $f(\gamma \cdot z) = f(z)$ for every $\gamma \in SL_2(\mathbb{Z})$ and $z \in \mathfrak{H}$ is constant.
4. (Two forms of the same weight) Let $k$ be an integer, let $f$, $g \in \mathbf{M}_k$, and suppose that no value of $g$ is $0$. If $f$ is the zero function or $\operatorname{ord}_\infty(g) \le \operatorname{ord}_\infty(f)$, then there is a complex number $c$ with $f = cg$.
:::

## 직관

정칙함수의 절댓값은 영역의 안쪽에서 최댓값을 가질 수 없습니다. 상수함수일 때만 예외입니다. 그런데 무게 $0$인 모듈러 형식은 기본 영역 $\mathbf{F}$에서의 값이 전부입니다. $\mathbf{F}$는 위쪽 끝만 빼면 콤팩트하고, 첨점 형식은 그 위쪽 끝에서 $0$으로 갑니다. 그러니 $|f|$는 $\mathbf{F}$의 어딘가에서 최댓값을 갖고, 다른 점에서의 값은 모두 $\mathbf{F}$에서도 나타나므로 이것은 $\mathfrak{H}$ 전체에서의 최댓값입니다. 최대 절댓값 원리와 부딪치지 않으려면 $f$는 상수여야 합니다.

이 정리는 두 함수가 같다는 것을 증명하는 도구로 쓰입니다. 무게가 같은 두 형식의 비를 만들어 정칙이고 유계라는 것만 확인하면, 비는 저절로 상수입니다. 남은 일은 한 곳에서 그 상수를 재는 것뿐입니다.

## 증명

:::idea
첨점 형식에서 절댓값이 가장 큰 점을 찾는다. 상수를 빼면 무게 $0$인 모든 모듈러 형식이 첨점 형식이 된다.
:::

:::hint
$f(z_1) \ne 0$이면, 허수부가 충분히 큰 곳에서는 $|f(z)| < |f(z_1)|$이다. $\mathbf{F}$의 나머지 부분은 콤팩트한가?
:::

:::proof
**1의 증명.** $f \in \mathbf{S}_0$이고 $f(z_1) \ne 0$인 $z_1 \in \mathfrak{H}$가 있다고 하자. [[modular-form]]의 (1)에 의해 모든 $\gamma \in SL_2(\mathbb{Z})$에서 $f(\gamma \cdot z) = f(z)$이다. $f(\infty) = 0$이므로 [[q-expansion]]의 (6)의 (iii)에 의해 실수 $Y$가 있어 $\operatorname{Im} z \ge Y$이면 $|f(z)| < |f(z_1)|$이다.
$$
K = \{z \in \mathbf{F} : \operatorname{Im} z \le Y\}
$$
는 $\mathbb{C}$의 콤팩트 부분집합이다([[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]]의 (1)). 같은 항목의 (2)에 의해 $\gamma \cdot z_1 \in \mathbf{F}$인 $\gamma$가 있고, $|f(\gamma \cdot z_1)| = |f(z_1)|$이므로 $\operatorname{Im}(\gamma \cdot z_1) < Y$이다. 곧 $\gamma \cdot z_1 \in K$이고 $K$는 공집합이 아니다. $f$는 연속이므로 $K$의 모든 $z$에서 $|f(z)| \le |f(z_0)|$인 $z_0 \in K$가 있다([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)의 (ii)). 특히 $|f(z_1)| \le |f(z_0)|$이다.

$w \in \mathfrak{H}$라 하고 $\delta \cdot w \in \mathbf{F}$인 $\delta \in SL_2(\mathbb{Z})$를 잡는다. $\delta \cdot w \in K$이면 $|f(w)| = |f(\delta \cdot w)| \le |f(z_0)|$이다. $\delta \cdot w \notin K$이면 $\operatorname{Im}(\delta \cdot w) > Y$이므로 $|f(w)| < |f(z_1)| \le |f(z_0)|$이다. 따라서 $\mathfrak{H}$의 모든 $w$에서 $|f(w)| \le |f(z_0)|$이다. $\mathfrak{H}$는 영역이므로([[upper-half-plane]]의 (1)) [[maximum-modulus-principle]]의 (2)에 의해 $f$는 상수함수이다. 그러나 $\operatorname{Im} z \ge Y$인 $z \in \mathfrak{H}$에서 $|f(z)| < |f(z_1)|$이므로 모순이다.

**2의 증명.** 상수함수는 $\mathbf{M}_0$의 원소이다([[modular-form]]의 (5)). 거꾸로 $f \in \mathbf{M}_0$이면 $f$에서 상수함수 $f(\infty)$를 뺀 함수는 $\mathbf{M}_0$의 원소이고 상수항이 $0$이므로([[products-of-modular-forms]]의 (1)) (1)에 의해 영함수이다. 따라서 $f$는 상수함수이다. 영함수가 아닌 상수함수 $1$ 하나로 된 열은 일차독립이고([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)) $\mathbf{M}_0$을 생성하므로 차원은 $1$이다.

**3의 증명.** 첫 문장의 $f$는 $k = 0$일 때의 (M1)–(M3)을 만족하므로 $\mathbf{M}_0$의 원소이고, (2)에 의해 상수함수이다. 둘째 문장의 등식에 $\gamma = T$, $S$를 넣으면 첫 문장의 가정이 된다([[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (8)).

**4의 증명.** 모듈러 형식의 공간과 곱의 (4)의 (i)에 의해 $f/g \in \mathbf{M}_0$이고, (2)에 의해 $f/g$는 상수함수이다. 그 값을 $c$라 하면 $f = cg$이다.
:::

## 예시와 반례

:::example[$1$과 견주기]
$f \in \mathbf{M}_k$와 $g \in \mathbf{M}_l$에 대하여 $lm = kn$인 자연수 $m$, $n$이 있고 $g^m$과 $f^n$의 몫이 정칙이고 $\infty$에서 유계이면, 무게가 $lm - kn = 0$이므로 그 몫은 상수입니다. 값을 하나하나 계산하지 않고도 $g^m = c f^n$ 꼴의 등식을 얻는 길입니다.
:::

:::counterexample[$S$에 대한 등식이 없는 $\exp(2\pi i z)$]
정칙이고 $\infty$에서 유계이며 $f(z + 1) = f(z)$이지만 상수함수가 아닙니다. (3)에서 $f(-1/z) = f(z)$를 뺄 수 없습니다.
:::

:::counterexample[$T$에 대한 등식이 없는 $\dfrac{z}{z^2 - 1}$]
$z = \pm 1$은 $\mathfrak{H}$의 점이 아니므로 $\mathfrak{H}$에서 정칙입니다. $z$에 $-1/z$를 넣으면
$$
\frac{-1/z}{1/z^2 - 1} = \frac{-z}{1 - z^2} = \frac{z}{z^2 - 1}
$$
이고, $\operatorname{Im} z \ge 2$이면 $|z^2 - 1| \ge |z|^2 - 1 \ge \frac{3}{4}|z|^2$이므로 $\infty$에서 유계입니다. $i$에서의 값은 $-\dfrac{i}{2}$이고 $2i$에서의 값은 $-\dfrac{2i}{5}$이므로 상수함수가 아닙니다.
:::

:::counterexample[정칙이 아닌 불변함수]
$i$의 궤도에서 값이 $1$이고 다른 점에서 값이 $0$인 함수는 모든 $\gamma$에서 $f(\gamma \cdot z) = f(z)$이고 유계이지만 상수함수가 아닙니다. 이 함수는 $i$에서 연속이 아닙니다. 불변이고 유계라는 것만으로는 모자랍니다.
:::

## 확인 질문

:::check[$f \in \mathbf{M}_0$이고 $f(2i) = 3$이면 $f(i/2)$와 $f(\infty)$는 얼마인가?]
$f$는 상수함수이므로 둘 다 $3$입니다.
:::

:::check[(1)의 증명에서 $f(\infty) = 0$은 왜 필요했는가?]
$\mathbf{F}$의 위쪽에서 $|f|$가 $|f(z_1)|$보다 작다는 것을 얻는 데에 필요했습니다. 그래야 최댓값을 콤팩트한 $K$ 안에서 찾을 수 있습니다. $f(\infty) \ne 0$이면 $|f|$의 값이 위로 가면서 가장 큰 값에 다가가기만 하고 닿지 않을 가능성을 이 논법으로는 막지 못합니다. 그래서 (2)에서는 먼저 $f(\infty)$를 뺐습니다.
:::
