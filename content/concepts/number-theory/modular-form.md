---
title: 모듈러 형식과 첨점 형식
title_en: Modular Forms and Cusp Forms
aliases: [모듈러 형식, 보형 형식, 첨점 형식, 커스프 형식, modular form, cusp form, modular form of level one]
kind: definition
field: number-theory
msc: ["11"]
level: undergrad
summary: "상반평면에서 정칙이고, z 를 z + 1 로 바꾸면 값이 그대로이며 −1/z 로 바꾸면 z 의 k 제곱이 곱해지고, 허수부가 큰 곳에서 유계인 함수를 무게 k 인 모듈러 형식이라 한다. q-전개의 상수항이 0 이면 첨점 형식이다. SL₂(ℤ) 의 모든 원소에서 같은 꼴의 등식이 성립하고, 무게가 홀수이면 영함수뿐이며, 영함수가 아니면 무게는 하나로 정해진다."
requires: [upper-half-plane, two-generators-of-sl2z, moebius-action-on-upper-half-plane, modular-group-is-a-free-product, q-expansion, weight-k-transformation, complex-derivative, complex-number, modulus-of-complex-number, power-of-a-complex-number, even-and-odd]
sources:
  - ref: stein-modular-forms
    loc: "1.2절, Definition 1.4, 1.5, 1.6, 1.8 과 (1.2.2), p.3–4; 1.6절 Exercise 1.4, p.12 와 그 풀이, p.192"
    checked: original
    note: "출처는 모든 γ 에서의 변환식을 만족하는 'meromorphic function' 을 'weakly modular function' 으로 먼저 정하고, 정칙이고 ∞ 에서도 정칙인 것을 모듈러 형식이라 한다. 이 항목은 그 함수를 거치지 않고 S 와 T 의 두 등식과 ∞ 에서 유계라는 조건으로 정의하며, 모든 γ 에서의 등식은 (1)이다. 두 등식이면 충분하다는 것은 출처의 (1.2.2) 앞 문장에 있다. (2)는 Exercise 1.4 의 특별한 경우이고, p.3 의 본문에도 진술되어 있다. 풀이는 −I₂ 에서의 변환식을 쓴다. p.3 은 상수함수의 무게가 0 이라고도 적으며, 이것은 (5)의 첫 문장이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.1절, Definition 3.1 과 Remarks 3.2 의 2, 3, p.10; 3.2절, Proposition 3.8 의 뒤 문단, p.13"
    checked: original
    note: "정칙이고 허수부가 커질 때 유계라는 조건은 출처의 정의와 같다. 출처의 첨점 형식은 허수부가 커질 때 0 으로 가는 것이고, 그것이 상수항이 0 인 것과 같다는 것이 Remarks 3.2 의 3 이다. (2)는 Remarks 3.2 의 2 에 있다. S 와 T 의 두 등식만 확인하면 된다는 것은 p.13 에 있다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Definition 1, Remark 2 와 Remark 3 의 뒤 문장, p.2"
    checked: original
    note: "유계라는 조건 대신 허수부가 커질 때 극한이 유한하다고 적는다. (2)는 Remark 2 에 있다. Remark 3 의 뒤 문장은 그때까지 나온 모듈러 형식의 예가 상수함수뿐이라고 적는다((5))."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/Basic.lean:77 (ModularForm), 85 (CuspForm); Mathlib/NumberTheory/ModularForms/LevelOne/Basic.lean:50 (wt_eq_zero_of_eq_const); Mathlib/NumberTheory/ModularForms/LevelOne/DimensionFormula.lean:150 (levelOne_odd_weight_eq_zero)"
    checked: original
    note: "(2)는 DimensionFormula 의 150 의 줄에 있다. LevelOne/Basic 의 50 은 상수함수가 무게 k 이면 k = 0 이거나 그 상수가 0 이라는 것으로, (5)의 둘째 문장이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane]], 군 $SL_2(\mathbb{Z})$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 아랫줄은 [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]], 작용 $\gamma \cdot z$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 것이다. 정칙함수는 [[complex-derivative|복소 미분]], "$\infty$에서 유계", $q$-전개와 $f(\infty)$는 [[q-expansion]], $f|_k\gamma$는 [[weight-k-transformation]]의 것이다.

**모듈러 형식.** $k$가 정수라 하자. 함수 $f : \mathfrak{H} \to \mathbb{C}$가 **무게 $k$인 모듈러 형식**(modular form of weight $k$)이라는 것은 정확히 다음이 모두 성립할 때이다.

- (M1) $f$는 정칙함수이다.
- (M2) 모든 $z \in \mathfrak{H}$에서 $f(z + 1) = f(z)$이고 $f(-1/z) = z^k f(z)$이다.
- (M3) $f$는 $\infty$에서 유계이다.

무게 $k$인 모듈러 형식은 $q$-전개를 갖는다. 무게 $k$인 모듈러 형식 $f$ 가운데 $f(\infty) = 0$인 것을 **무게 $k$인 첨점 형식**(cusp form of weight $k$)이라 한다. 무게 $k$인 모듈러 형식 전체의 집합을 $\mathbf{M}_k$, 무게 $k$인 첨점 형식 전체의 집합을 $\mathbf{S}_k$로 쓴다. $\mathbf{S}_k \subseteq \mathbf{M}_k$이다.

다음이 성립한다. 아래에서 $k$, $l$은 정수이다.

1. (모든 원소에서의 등식) $f \in \mathbf{M}_k$이고 $\gamma \in SL_2(\mathbb{Z})$의 아랫줄이 $(c, d)$이면 $f|_k\gamma = f$이다. 곧 모든 $z \in \mathfrak{H}$에서
   $$
   f(\gamma \cdot z) = (cz + d)^k f(z)
   $$
   이다. 특히 $f(\gamma \cdot z) = 0$인 것은 정확히 $f(z) = 0$일 때이다.
2. (홀수 무게) $k$가 홀수이면 $\mathbf{M}_k$의 원소는 영함수뿐이다.
3. (허수축에서) $f \in \mathbf{M}_k$이고 $t$가 양의 실수이면
   $$
   f(i/t) = (it)^k f(it)
   $$
   이다.
4. (무게는 하나) 영함수는 모든 정수 $k$에서 $\mathbf{S}_k$의 원소이다. $f \in \mathbf{M}_k$이고 $f \in \mathbf{M}_l$이며 $f$가 영함수가 아니면 $k = l$이다.
5. (상수함수) 상수함수는 $\mathbf{M}_0$의 원소이다. $k \ne 0$이면 영함수가 아닌 상수함수는 $\mathbf{M}_k$의 원소가 아니다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the group $SL_2(\mathbb{Z})$, bottom rows and the action $\gamma \cdot z$ are those of the entries on the upper half-plane, on the modular group as a free product, on the matrices $S$ and $T$ of $SL_2(\mathbb{Z})$, and on the action of $SL_2(\mathbb{Z})$ on the upper half-plane. Holomorphic functions are those of the entry on complex differentiation; "bounded at infinity", $q$-expansions and $f(\infty)$ are those of the entry on the $q$-expansion of a periodic function; $f|_k\gamma$ is that of the entry on the weight-$k$ transformation.

**Modular form.** Let $k$ be an integer. A function $f : \mathfrak{H} \to \mathbb{C}$ is a **modular form of weight $k$** exactly when all of the following hold.

- (M1) $f$ is holomorphic.
- (M2) $f(z + 1) = f(z)$ and $f(-1/z) = z^k f(z)$ for every $z \in \mathfrak{H}$.
- (M3) $f$ is bounded at infinity.

A modular form of weight $k$ has a $q$-expansion. A modular form $f$ of weight $k$ with $f(\infty) = 0$ is called a **cusp form of weight $k$**. We write $\mathbf{M}_k$ for the set of all modular forms of weight $k$ and $\mathbf{S}_k$ for the set of all cusp forms of weight $k$. We have $\mathbf{S}_k \subseteq \mathbf{M}_k$.

The following hold. Below, $k$ and $l$ are integers.

1. (The equality for all elements) If $f \in \mathbf{M}_k$ and $\gamma \in SL_2(\mathbb{Z})$ has bottom row $(c, d)$, then $f|_k\gamma = f$. That is, for every $z \in \mathfrak{H}$
   $$
   f(\gamma \cdot z) = (cz + d)^k f(z).
   $$
   In particular $f(\gamma \cdot z) = 0$ exactly when $f(z) = 0$.
2. (Odd weight) If $k$ is odd, the only element of $\mathbf{M}_k$ is the zero function.
3. (On the imaginary axis) If $f \in \mathbf{M}_k$ and $t$ is a positive real number, then
   $$
   f(i/t) = (it)^k f(it).
   $$
4. (Only one weight) The zero function is an element of $\mathbf{S}_k$ for every integer $k$. If $f \in \mathbf{M}_k$, $f \in \mathbf{M}_l$ and $f$ is not the zero function, then $k = l$.
5. (Constant functions) Constant functions are elements of $\mathbf{M}_0$. If $k \ne 0$, a constant function that is not the zero function is not an element of $\mathbf{M}_k$.
:::

## 직관

모듈러 형식은 대칭이 아주 많은 함수입니다. $z$를 옆으로 $1$만큼 옮겨도 값이 같고, $z$를 $-1/z$로 바꾸면 정해진 인수 $z^k$만큼만 바뀝니다. 두 규칙을 번갈아 쓰면 $SL_2(\mathbb{Z})$의 모든 원소에 대한 규칙이 됩니다. 그래서 기본 영역 $\mathbf{F}$에서의 값만 알면 $\mathfrak{H}$ 전체에서의 값을 압니다.

(M3)은 $\mathbf{F}$가 위로 끝없이 뻗어 있기 때문에 붙는 조건입니다. $\mathbf{F}$를 어떤 높이에서 자르면 콤팩트하지만 그 위쪽은 콤팩트하지 않습니다. 위쪽에서 $f$가 함부로 커지지 못하게 막아 두면, $f$는 마치 콤팩트한 곳 위의 함수처럼 다룰 수 있습니다. 첨점 형식은 위쪽으로 가면서 $0$으로 가는 것입니다.

(3)은 $f$가 실수축 가까이에서 어떻게 되는지를 알려 줍니다. $t$가 크면 $f(it)$는 $f(\infty)$에 가깝고, $i/t$는 실수축에 가까운 점입니다. 두 값이 $(it)^k$으로 이어지므로, 위쪽에서의 거동이 실수축 가까이에서의 거동을 정합니다.

지금 예로 들 수 있는 모듈러 형식은 무게 $0$인 상수함수와 영함수뿐입니다. 다른 예를 만드는 일은 다음 단원에서 합니다.

## 증명

:::proof
**1의 증명.** (M2)와 [[weight-k-transformation]]의 (6)에 의해 $f|_kT = f$이고 $f|_kS = f$이므로, 같은 항목의 (5)에 의해 모든 $\gamma$에서 $f|_k\gamma = f$이고 진술의 등식이 성립한다. $cz + d \ne 0$이므로([[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (1)) $(cz + d)^k \ne 0$이고, 마지막 문장이 나온다.

**2의 증명.** $f \in \mathbf{M}_k$이면 (1)에 의해 $f|_k(-I_2) = f$이다. 무게 k 의 변환의 (2)에 의해 왼쪽은 $(-1)^k f = -f$이므로 $2f = 0$이고 $f$는 영함수이다.

**3의 증명.** $it \in \mathfrak{H}$이고 $-1/(it) = i/t$이다. (M2)의 둘째 등식에 $z = it$를 넣으면 된다.

**4의 증명.** 영함수는 (M1)–(M3)을 만족하고 $q$-전개의 계수가 모두 $0$이다. $f \in \mathbf{M}_k \cap \mathbf{M}_l$이고 $f(z_1) \ne 0$이라 하자. $f$는 연속이므로 어떤 실수 $r > 0$이 있어, $|z - z_1| < r$이면 $z \in \mathfrak{H}$이고 $f(z) \ne 0$이다. $|z_1| \ne 1$이면 $z = z_1$로 두고, $|z_1| = 1$이면 $z = (1 + r/2)z_1$로 둔다. 어느 경우에나 $z \in \mathfrak{H}$이고 $f(z) \ne 0$이며 $|z| \ne 1$이다. $z^k f(z) = f(-1/z) = z^l f(z)$이므로 $z^{k-l} = 1$이고, $|z|^{k-l} = 1$이다. $|z|$는 $1$이 아닌 양의 실수이므로 $k - l = 0$이다.

**5의 증명.** 값이 모두 $a$인 함수는 정칙이고 $\infty$에서 유계이며, $z^0 a = a$이므로 $\mathbf{M}_0$의 원소이다. 값이 모두 $a \ne 0$인 함수가 $\mathbf{M}_k$의 원소이면 (3)에 $t = 2$를 넣어 $a = (2i)^k a$이고, 따라서 $1 = |2i|^k = 2^k$이고 $k = 0$이다.
:::

## 예시와 반례

:::example[무게 $4$인 모듈러 형식의 $i/2$에서의 값]
$f \in \mathbf{M}_4$이면 (3)에서 $t = 2$로 두어 $f(i/2) = (2i)^4 f(2i) = 16 f(2i)$입니다. (1)로 다른 점도 옮길 수 있습니다. 아랫줄이 $(2, 1)$인 $\gamma = \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$에서 $\gamma \cdot i = \dfrac{i}{2i + 1} = \dfrac{2 + i}{5}$이므로 $f\Bigl(\dfrac{2 + i}{5}\Bigr) = (2i + 1)^4 f(i)$이고, $(1 + 2i)^4 = (-3 + 4i)^2 = -7 - 24i$입니다. 이런 $f$가 영함수 말고도 있는지는 이 계산이 말해 주지 않습니다.
:::

:::counterexample[(M2)의 첫째 등식만 만족하는 함수 $q = \exp(2\pi i z)$]
정칙이고 $\infty$에서 유계이며 $z$를 $z + 1$로 바꾸어도 값이 같습니다. 그러나 어떤 정수 $k$에서도 모듈러 형식이 아닙니다. 모듈러 형식이라면 (3)에서 $t = 1$, $2$로 두어 $1 = i^k$과 $\exp(-\pi) = (2i)^k \exp(-4\pi)$, 곧 $2^k = \exp(3\pi)$가 되어야 합니다. $8 < 3\pi < 10$이고 $\exp(3\pi)$는 약 $12391.6$이므로 $2^{13} = 8192$와 $2^{14} = 16384$ 사이에 있고, 그런 정수 $k$는 없습니다.
:::

:::counterexample[(M2)의 둘째 등식만 만족하는 함수 $z - \dfrac{1}{z}$]
$f(z) = z - \dfrac{1}{z}$이면 $f(-1/z) = -\dfrac{1}{z} + z = f(z)$이므로 무게 $0$의 둘째 등식이 성립합니다. 그러나 $f(i) = 2i$이고 $f(i + 1) = (1 + i) - \dfrac{1 - i}{2} = \dfrac{1 + 3i}{2}$이므로 $f(z + 1) = f(z)$는 성립하지 않습니다.
:::

## 확인 질문

:::check[$f \in \mathbf{M}_k$이고 $k$가 $4$의 배수가 아니면 $f(i)$는 얼마인가?]
$0$입니다. (3)에 $t = 1$을 넣으면 $f(i) = i^k f(i)$이고, $k$가 $4$의 배수가 아니면 $i^k \ne 1$입니다. $k$가 $4$의 배수일 때는 이 등식이 아무 말도 하지 않습니다.
:::

:::check[$f \in \mathbf{S}_k$가 $\mathfrak{H}$ 전체에서 $\operatorname{Im} z$가 $0$으로 갈 때 $0$으로 간다고 할 수 있는가?]
첨점 형식의 정의는 허수부가 커질 때만 말합니다. 허수축에서는 (3)에 의해 $|f(i/t)| = t^k |f(it)|$이고, $t \ge 1$이면 $|f(it)| \le C \exp(-2\pi t)$이므로([[q-expansion]]의 (6)의 (ii)) $t$가 커질 때 $f(i/t)$는 $0$으로 갑니다. 그러나 다른 점들을 거쳐 실수축에 다가갈 때는 그렇지 않을 수 있습니다. $f(z_0) \ne 0$인 $z_0$이 있으면, $n$이 커질 때 $T^n$으로 옮긴 뒤 $S$로 옮긴 점 $\dfrac{-1}{z_0 + n}$의 허수부는 $0$으로 가지만 그 점에서의 값의 절댓값은 $|z_0 + n|^k |f(z_0)|$이고, $k \ge 0$이면 이것은 $0$으로 가지 않습니다.
:::
