---
title: 모듈러 형식의 공간과 곱
title_en: Spaces and Products of Modular Forms
aliases: [모듈러 형식의 공간, 모듈러 형식의 곱, 첨점 형식의 공간, space of modular forms, product of modular forms]
kind: theorem
field: number-theory
msc: ["11"]
level: undergrad
summary: "무게가 같은 모듈러 형식 전체는 복소수체 위의 벡터공간이고 첨점 형식 전체는 그 부분공간이다. 곱하면 무게가 더해지고, 0 이 아닌 두 형식의 곱은 0 이 아니다. 첨점 형식의 공간의 차원을 알면 모듈러 형식의 공간의 차원도 알 수 있고, 영점이 없는 형식으로 나눈 몫이 다시 모듈러 형식일 조건을 얻는다."
requires: [modular-form, upper-half-plane, weight-k-transformation, q-expansion, operations-on-q-expansions, complex-field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, continuity-of-complex-operations]
proof: full
sources:
  - ref: stein-modular-forms
    loc: "1.2절, Definition 1.4 의 뒤 문단, p.3; 1.6절 Exercise 1.3, p.11–12 와 그 풀이, p.191–192; 2.2절, Lemma 2.12 와 그 앞 문단, p.18, Theorem 2.17 의 증명, p.19"
    checked: original
    note: "(1)–(3)의 근거이다. 무게가 k₁, k₂ 인 두 함수의 곱의 무게가 k₁ + k₂ 라는 문장이 p.3 에 있고, Exercise 1.3 의 (d)는 두 모듈러 형식의 곱이 모듈러 형식임을 보이라는 문제이다. (b)는 역수를 묻는데 'weakly modular function' 에 대한 것이다. 확인 질문 '$g \\in \\mathbf{S}_l$이 $\\mathfrak{H}$에서 영점을 갖지 않으면 $1/g$는 무게 $-l$인 모듈러 형식인가?'가 같은 역수를 다룬다. 이 항목의 (4)는 몫이 정칙이고 ∞ 에서 유계일 조건을 함께 적는다. p.18 은 f 를 f(∞) 로 보내는 사상의 핵이 S_k 라는 것을 완전열로 적고((1)), Lemma 2.12 는 k ≥ 4 가 짝수일 때 M_k 가 S_k 와 G_k 의 상수배 전체의 직합이라고 진술한다. (3)은 G_k 대신 첨점 형식이 아닌 아무 형식 f₀ 을 쓴 것이고, Theorem 2.17 의 증명도 첨점 형식이 아닌 g 에서 f − αg 가 첨점 형식인 α 를 잡는다."
  - ref: cohen-introduction-modular-forms
    loc: "3.1절, Definition 3.3, p.10; 3.2절, Corollary 3.6 의 뒤 문단, p.12; 3.9절 Modular Functions and Complex Multiplication, p.26–27"
    checked: original
    note: "두 공간의 이름과 기호, 곱의 무게가 두 무게의 합이라는 문장의 근거이다. 3.9절은 무게가 같은 두 형식의 몫으로 무게 0 의 유리형 함수를 얻는다. (4)는 몫이 다시 모듈러 형식이 되는 조건이고, 무게가 같을 것을 요구하지 않는다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/Basic.lean:308, 316 (mul); Mathlib/NumberTheory/ModularForms/CuspFormSubmodule.lean:142 (isCuspForm_iff_coeffZero_eq_zero), 152 (sub_smul_isCuspForm); Mathlib/NumberTheory/ModularForms/QExpansion.lean:654 (mul_ne_zero)"
    checked: original
    note: "(1)은 308 과 142, (2)는 316 과 654 의 줄에 있다. 152 는 상수항이 0 이 아닌 형식의 알맞은 상수배를 빼면 첨점 형식이 된다는 것으로, (3)의 증명의 핵심이다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Definition 5 와 Proposition 2, p.6; Theorem 2 의 증명, p.7–8"
    checked: original
    note: "출처는 무게 k 인 모듈러 형식 전체와 첨점 형식 전체를 공간으로 정하고((1)), 모든 무게를 모은 직합이 등급 있는 ℂ-대수라고 진술한다. 그 곱이 (2)의 곱이다. Theorem 2 의 증명은 상수항이 a₀ 인 f 에서 상수항이 1 인 형식의 a₀ 배를 빼어 첨점 형식을 얻으며, (3)의 증명과 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
무게 $k$인 모듈러 형식 전체의 집합 $\mathbf{M}_k$와 첨점 형식 전체의 집합 $\mathbf{S}_k$는 [[modular-form]], 상반평면 $\mathfrak{H}$는 [[upper-half-plane]], $f(\infty)$는 [[q-expansion]], $\infty$에서의 차수 $\operatorname{ord}_\infty$는 [[operations-on-q-expansions]]의 것이다. 함수의 합, 상수배, 곱, 거듭제곱, 몫은 [[continuity-of-complex-operations]]의 뜻이다. 벡터공간은 체 $\mathbb{C}$([[complex-field]]) 위의 [[vector-space-over-a-field]]의 것이고, 부분공간은 [[span-and-independence-over-a-field]], 유한차원과 $\dim_{\mathbb{C}}$는 [[dimension-over-a-field]], 선형사상과 핵은 [[linear-maps-over-a-field]]의 것이다.

아래에서 $k$, $l$은 정수이다.

1. (벡터공간) $\mathbf{M}_k$는 함수의 합과 상수배로 $\mathbb{C}$ 위의 벡터공간이고, 그 영벡터는 영함수이다. $f$에서의 값이 $f(\infty)$인 함수 $\mathbf{M}_k \to \mathbb{C}$는 선형사상이고 그 핵은 $\mathbf{S}_k$이다. 따라서 $\mathbf{S}_k$는 $\mathbf{M}_k$의 부분공간이다.
2. (곱) $f \in \mathbf{M}_k$이고 $g \in \mathbf{M}_l$이면 $fg \in \mathbf{M}_{k+l}$이고 $(fg)(\infty) = f(\infty)\,g(\infty)$이다. 따라서 $f$와 $g$ 가운데 하나가 첨점 형식이면 $fg \in \mathbf{S}_{k+l}$이다. $f$와 $g$가 둘 다 영함수가 아니면 $fg$도 영함수가 아니다. $0$ 이상인 정수 $m$에서 $f^m \in \mathbf{M}_{mk}$이다.
3. (차원) $\mathbf{S}_k$가 유한차원이라 하자. 그러면 $\mathbf{M}_k$도 유한차원이다. $\mathbf{M}_k \ne \mathbf{S}_k$이면
   $$
   \dim_{\mathbb{C}} \mathbf{M}_k = \dim_{\mathbb{C}} \mathbf{S}_k + 1
   $$
   이다. 이때 $f_0 \in \mathbf{M}_k$가 첨점 형식이 아니면, 모든 $f \in \mathbf{M}_k$에 대하여 $f = \alpha f_0 + h$인 복소수 $\alpha$와 $h \in \mathbf{S}_k$가 한 쌍 있고 하나뿐이다.
4. (몫) $f \in \mathbf{M}_k$, $g \in \mathbf{M}_l$이고 $g$의 모든 값이 $0$이 아니라 하자.
   - (i) $f$가 영함수이거나 $\operatorname{ord}_\infty(g) \le \operatorname{ord}_\infty(f)$이면 $f/g \in \mathbf{M}_{k-l}$이다.
   - (ii) $f$가 영함수이거나 $\operatorname{ord}_\infty(g) < \operatorname{ord}_\infty(f)$이면 $f/g \in \mathbf{S}_{k-l}$이다.
:::

:::english
The set $\mathbf{M}_k$ of all modular forms of weight $k$ and the set $\mathbf{S}_k$ of all cusp forms are those of the entry on modular forms and cusp forms; the upper half-plane $\mathfrak{H}$, $f(\infty)$ and the order at infinity $\operatorname{ord}_\infty$ are those of the entries on the upper half-plane, on the $q$-expansion of a periodic function, and on operations on $q$-expansions. Sums, scalar multiples, products, powers and quotients of functions are meant as in the entry on the continuity of operations on complex numbers. Vector spaces are those over the field $\mathbb{C}$ in the entry on vector spaces over a field; subspaces, finite dimension with $\dim_{\mathbb{C}}$, and linear maps with their kernels are those of the entries on span and independence, on dimension, and on linear maps over a field.

Below, $k$ and $l$ are integers.

1. (Vector space) With the sum and scalar multiples of functions, $\mathbf{M}_k$ is a vector space over $\mathbb{C}$ whose zero vector is the zero function. The function $\mathbf{M}_k \to \mathbb{C}$ whose value at $f$ is $f(\infty)$ is a linear map with kernel $\mathbf{S}_k$. Hence $\mathbf{S}_k$ is a subspace of $\mathbf{M}_k$.
2. (Products) If $f \in \mathbf{M}_k$ and $g \in \mathbf{M}_l$, then $fg \in \mathbf{M}_{k+l}$ and $(fg)(\infty) = f(\infty)\,g(\infty)$. Hence if one of $f$ and $g$ is a cusp form, then $fg \in \mathbf{S}_{k+l}$. If neither $f$ nor $g$ is the zero function, then neither is $fg$. For an integer $m \ge 0$, $f^m \in \mathbf{M}_{mk}$.
3. (Dimension) Let $\mathbf{S}_k$ be finite-dimensional. Then so is $\mathbf{M}_k$. If $\mathbf{M}_k \ne \mathbf{S}_k$, then
   $$
   \dim_{\mathbb{C}} \mathbf{M}_k = \dim_{\mathbb{C}} \mathbf{S}_k + 1.
   $$
   In that case, if $f_0 \in \mathbf{M}_k$ is not a cusp form, then for every $f \in \mathbf{M}_k$ there is exactly one pair of a complex number $\alpha$ and $h \in \mathbf{S}_k$ with $f = \alpha f_0 + h$.
4. (Quotients) Let $f \in \mathbf{M}_k$ and $g \in \mathbf{M}_l$, and suppose that no value of $g$ is $0$.
   - (i) If $f$ is the zero function or $\operatorname{ord}_\infty(g) \le \operatorname{ord}_\infty(f)$, then $f/g \in \mathbf{M}_{k-l}$.
   - (ii) If $f$ is the zero function or $\operatorname{ord}_\infty(g) < \operatorname{ord}_\infty(f)$, then $f/g \in \mathbf{S}_{k-l}$.
:::

## 직관

무게가 같은 두 형식은 더할 수 있고, 무게가 달라도 곱할 수 있습니다. 더할 때는 두 함수에 붙는 인수 $(cz + d)^k$이 같아야 하나로 묶이고, 곱할 때는 두 인수가 곱해져 지수가 더해집니다. 그래서 무게가 작은 형식 몇 개를 알면 그 곱으로 무게가 큰 형식을 많이 만들 수 있습니다.

첨점 형식이 되는 조건은 $f(\infty) = 0$이라는 등식 하나입니다. 등식 하나는 차원을 많아야 $1$만큼 줄입니다. 그래서 $\mathbf{S}_k$를 알면 $\mathbf{M}_k$는 거의 안 것입니다. 상수항이 $0$이 아닌 형식 $f_0$을 하나라도 찾으면, 나머지 형식은 $f_0$의 상수배에 첨점 형식을 더한 것입니다.

나누기는 거꾸로 가는 길입니다. 영점이 없는 형식 $g$가 있으면 무게가 큰 문제를 무게가 작은 문제로 바꿀 수 있습니다. 나눈 뒤에도 $\infty$에서 유계이려면 $f$가 $g$만큼은 높은 차수에서 시작해야 합니다.

## 증명

"계산 (n)"은 [[operations-on-q-expansions]]의 번호, "변환 (n)"은 [[weight-k-transformation]]의 번호이다. 함수 $f : \mathfrak{H} \to \mathbb{C}$가 $\mathbf{M}_k$의 원소인 것은 정확히 $f$가 $q$-전개를 갖고 $f|_kS = f$일 때이다. (M1), (M3)과 (M2)의 첫째 등식이 $q$-전개를 갖는다는 말이고, 둘째 등식이 $f|_kS = f$이기 때문이다(변환 (6)).

:::idea
$\mathbf{M}_k$의 원소라는 것을 "$q$-전개를 갖는다"와 "$S$로 바뀌지 않는다"로 나눈다. 앞의 것은 $q$-전개의 계산이, 뒤의 것은 무게 $k$ 변환의 계산이 맡는다.
:::

:::hint
$f_0(\infty) \ne 0$이면 $f - \alpha f_0$의 상수항이 $0$이 되는 $\alpha$는 무엇인가?
:::

:::proof
**1의 증명.** $f$, $g \in \mathbf{M}_k$이고 $a \in \mathbb{C}$이면 계산 (1)의 (ii)와 변환 (3)의 (i)에 의해 $f + g$, $af \in \mathbf{M}_k$이다. 영함수도 $\mathbf{M}_k$의 원소이다([[modular-form]]의 (4)). 벡터공간의 조건은 모든 $z \in \mathfrak{H}$에서 값을 견주면 체 $\mathbb{C}$의 계산 법칙이다. $f$의 덧셈 역원은 $(-1)f$이다. 계산 (1)의 (ii)에 의해 $(f + g)(\infty) = f(\infty) + g(\infty)$이고 $(af)(\infty) = a\,f(\infty)$이므로 진술의 함수는 선형사상이다. 그 핵은 정의에 의해 $\mathbf{S}_k$이고, 핵은 부분공간이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)).

**2의 증명.** 계산 (1)의 (ii)에 의해 $fg$는 $q$-전개를 갖고 상수항은 $f(\infty)g(\infty)$이다. 변환 (3)의 (ii)에 의해 $(fg)|_{k+l}S = (f|_kS)(g|_lS) = fg$이다. 둘 다 영함수가 아니면 $fg$도 영함수가 아니라는 것은 계산 (5)의 (iii)이다. $f^0$은 상수함수 $1$이고 $\mathbf{M}_0$의 원소이며(모듈러 형식과 첨점 형식의 (5)), $f^{m+1} = f^m f$이므로 마지막 문장은 귀납으로 나온다.

**3의 증명.** $\mathbf{M}_k = \mathbf{S}_k$이면 $\mathbf{M}_k$는 유한차원이다. $\mathbf{M}_k \ne \mathbf{S}_k$라 하고 $f_0 \in \mathbf{M}_k$가 $f_0(\infty) \ne 0$이라 하자. $f \in \mathbf{M}_k$에 대하여 $\alpha = f(\infty)/f_0(\infty)$, $h = f - \alpha f_0$으로 두면 (1)에 의해 $h(\infty) = 0$이므로 $h \in \mathbf{S}_k$이고 $f = \alpha f_0 + h$이다. 거꾸로 $f = \alpha f_0 + h$, $h \in \mathbf{S}_k$이면 상수항을 견주어 $\alpha = f(\infty)/f_0(\infty)$이고, $h$도 정해진다. $n = \dim_{\mathbb{C}} \mathbf{S}_k$이고 $h_1, \dots, h_n$이 $\mathbf{S}_k$의 기저라 하자([[dimension-over-a-field]]의 (4)). 방금 보인 것에 의해 열 $h_1, \dots, h_n, f_0$은 $\mathbf{M}_k$를 생성한다. $f_0 \notin \mathbf{S}_k$이고 $h_1, \dots, h_n$의 생성은 $\mathbf{S}_k$이므로 이 열은 일차독립이다([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (4)의 (i)와 (5)). 따라서 이 열은 길이가 $n + 1$인 $\mathbf{M}_k$의 [[basis-over-a-field|기저]]이다.

**4의 증명.** 계산 (6)에 의해 $f/g$는 $q$-전개를 갖고, 변환 (3)의 (iii)에 의해 $(f/g)|_{k-l}S = f/g$이다. 따라서 (i)이 성립한다. (ii)에서 $f$가 영함수이면 $f/g$도 영함수이다. 아니면 계산 (6)에 의해 $\operatorname{ord}_\infty(f/g) \ge 1$이고, 계산 (5)의 (i)에 의해 $(f/g)(\infty) = 0$이다.
:::

## 예시와 반례

:::example[상수항으로 결정되는 경우]
어떤 $k$에서 $\mathbf{S}_k = \{0\}$이라는 것을 안다고 합시다. $f$, $g \in \mathbf{M}_k$이고 $f(\infty) = g(\infty)$이면 $f - g$는 상수항이 $0$이므로 첨점 형식이고, 따라서 $f = g$입니다. 상수항 하나만 견주어 두 함수가 모든 점에서 같다는 것을 압니다. (3)의 말로는 $\dim_{\mathbb{C}} \mathbf{M}_k$가 $0$이거나 $1$입니다.
:::

:::counterexample[무게가 다른 두 형식의 합 $1 + f$]
$f \in \mathbf{M}_4$가 영함수가 아니라 합시다. $1 \in \mathbf{M}_0$이지만 $1 + f$는 어떤 무게의 모듈러 형식도 아닙니다. $1 + f \in \mathbf{M}_k$라 하고 $f(z) \ne 0$인 $z$를 잡습니다. 아랫줄이 $(1, n)$인 $ST^n$에서의 등식을 두 가지로 쓰면, 모든 정수 $n$에서
$$
\begin{aligned}
&(z + n)^k\,(1 + f(z)) \\
&\quad = 1 + (z + n)^4 f(z)
\end{aligned}
$$
입니다. $k < 4$이면 양변을 $(z + n)^4$으로 나누고 $n$을 키워 $f(z) = 0$을 얻습니다. $k = 4$이면 모든 $n$에서 $(z + n)^4 = 1$입니다. $k > 4$이면 $(z + n)^k$으로 나누고 $n$을 키워 $1 + f(z) = 0$, 그러면 다시 모든 $n$에서 $(z + n)^4 = 1$입니다. 모두 모순입니다.
:::

## 확인 질문

:::check[$g \in \mathbf{S}_l$이 $\mathfrak{H}$에서 영점을 갖지 않으면 $1/g$는 무게 $-l$인 모듈러 형식인가?]
아닙니다. $1/g$는 정칙이고 $S$와 $T$에 대한 두 등식도 만족하지만, $\infty$에서 유계가 아닙니다. $m = \operatorname{ord}_\infty(g) \ge 1$이고, $\operatorname{Im} z$가 커지면 $|g(z)|$는 $0$으로 가기 때문입니다. (4)의 (i)에서 $f = 1$로 두면 $\operatorname{ord}_\infty(g) \le 0$이어야 하는데 이것이 깨집니다.
:::

:::check[$f \in \mathbf{M}_k$, $g \in \mathbf{M}_l$이고 $fg$가 첨점 형식이면 $f$와 $g$ 가운데 하나는 첨점 형식인가?]
그렇습니다. $(fg)(\infty) = f(\infty)\,g(\infty) = 0$이므로 두 복소수 가운데 하나가 $0$입니다.
:::
