---
title: 세 변환의 곱
title_en: The Product of Three Transforms
aliases: [세 함수의 곱으로 영함수임을 보이기, "product of three translates", "norm of a form to SL₂(ℤ)"]
kind: lemma
field: number-theory
msc: ["11F11"]
level: undergrad
summary: "2 만큼 옮겨도 그대로이고 −1/z 로 바꾸면 ±zᵏ 배가 되는 정칙함수에, 그것을 1 가까이로 옮긴 두 함수를 곱한다. 곱의 제곱은 SL₂(ℤ) 전체의 규칙을 지키므로, 무게가 작고 세 함수가 모두 |𝗋| 의 상수배로 눌리면 처음 함수는 영함수이다."
requires: [upper-half-plane, theta-function-on-upper-half-plane, two-generators-of-sl2z, moebius-action-on-upper-half-plane, modular-group-is-a-free-product, matrix-product, weight-k-transformation, modular-form, q-expansion, operations-on-q-expansions, first-coefficients-determine-modular-form, floor-function, identity-theorem, complex-derivative, complex-derivative-rules, continuity-of-complex-operations, modulus-of-complex-number, power-of-a-complex-number, complex-exponential-function, addition-law-of-complex-exponential, even-and-odd, theta-fourth-power-under-s, theta-at-the-cusp-one]
proof: full
sources:
  - ref: mathlib4-modular-forms
    loc: "ModularForm.norm, Mathlib/NumberTheory/ModularForms/NormTrace.lean:249–263; ModularForm.norm_ne_zero, Mathlib/NumberTheory/ModularForms/NormTrace.lean:265–270; ModularForm.isZero_of_neg_weight, Mathlib/NumberTheory/ModularForms/NormTrace.lean:311–318"
    checked: original
    note: "출처는 부분군 𝒢 의 무게 k 의 형식을 잉여류마다 변환한 것을 모두 곱해 큰 군 ℋ 의 형식을 만들고(norm), 그 곱이 영함수이면 처음 함수가 영함수임을 보인다. isZero_of_neg_weight 는 이것으로 무게가 음수인 형식이 영함수임을 보인다. 이 항목은 잉여류를 쓰지 않고 세 함수를 식으로 적으며, −1/z 에서 부호가 붙는 경우까지 다루려고 곱을 제곱한다. 증명은 이 사이트가 썼다."
  - ref: cohen-introduction-modular-forms
    loc: "6.2절의 끝과 Theorem 6.4, p.44; Exercise 6.6, pp.45–46"
    checked: original
    note: "출처는 Γ₀(N) 의 형식에 대한 영점의 개수 공식과 차원 공식을 진술하고, Exercise 6.6 에서 θ⁴ 과 θ⁸ 을 차원으로 정한다. (4)는 차원 공식 대신 쓰는 보조정리이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 군 $SL_2(\mathbb{Z})$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 행렬 $S$, $T$는 [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]], 무게 $k$의 변환 $f|_k\gamma$는 [[weight-k-transformation|무게 k 의 변환]]의 것이다. $\mathbf{M}_k$와 $\mathbf{S}_k$는 [[modular-form|모듈러 형식과 첨점 형식]], $\infty$에서의 차수 $\operatorname{ord}_\infty$는 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]], "$\infty$에서 유계"와 $q$-전개는 [[q-expansion|주기함수의 q-전개]], 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. 함수의 곱과 상수배는 [[continuity-of-complex-operations]]의 뜻이다. $z \in \mathfrak{H}$에 대하여 $\mathsf{r} = \exp(\pi i z)$로 쓴다.

$k$를 짝수, $\varepsilon$을 $1$ 또는 $-1$이라 하고, $f : \mathfrak{H} \to \mathbb{C}$를 정칙함수라 하자. 모든 $z \in \mathfrak{H}$에서
$$
\begin{aligned}
f(z + 2) &= f(z), \\
f(-1/z) &= \varepsilon z^k f(z)
\end{aligned}
$$
라 하자. $f_1 = f|_kT$, $f_2 = f|_k(TS)$로 두고 $F = f f_1 f_2$라 하자. 곧
$$
\begin{aligned}
f_1(z) &= f(z + 1), \\
f_2(z) &= z^{-k} f\Bigl(1 - \frac{1}{z}\Bigr), \\
F(z) &= f(z)\,f_1(z)\,f_2(z)
\end{aligned}
$$
이다. 다음이 성립한다.

1. (세 함수는 서로 옮겨 간다)
   $$
   \begin{aligned}
   f|_kT &= f_1, & f|_kS &= \varepsilon f, \\
   f_1|_kT &= f, & f_1|_kS &= f_2, \\
   f_2|_kT &= \varepsilon f_2, & f_2|_kS &= f_1
   \end{aligned}
   $$
   이다.
2. (곱의 변환) $F$는 정칙함수이고 $F|_{3k}T = \varepsilon F$, $F|_{3k}S = \varepsilon F$이다. 따라서 모든 $z \in \mathfrak{H}$에서
   $$
   \begin{aligned}
   F(z + 1)^2 &= F(z)^2, \\
   F(-1/z)^2 &= z^{6k} F(z)^2
   \end{aligned}
   $$
   이다.
3. (크기) 양의 실수 $c$와 실수 $C$가 있어, $\operatorname{Im} z \ge c$인 모든 $z \in \mathfrak{H}$에서
   $$
   \begin{aligned}
   |f(z)| &\le C\,|\mathsf{r}|, \\
   |f_1(z)| &\le C\,|\mathsf{r}|, \\
   |f_2(z)| &\le C\,|\mathsf{r}|
   \end{aligned}
   $$
   라 하자. 그러면 $F^2 \in \mathbf{S}_{6k}$이고, $F^2$은 영함수이거나 $\operatorname{ord}_\infty(F^2) \ge 3$이다.
4. (무게가 작으면 영함수) (3)의 가정에 더해 $k$가 $0$, $2$, $4$ 가운데 하나이면 $f$는 영함수이다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the group $SL_2(\mathbb{Z})$, the matrices $S$ and $T$, and the weight-$k$ transform $f|_k\gamma$ are as in their entries. $\mathbf{M}_k$ and $\mathbf{S}_k$, the order at infinity $\operatorname{ord}_\infty$, being bounded at $\infty$, $q$-expansions, and holomorphic functions are as in their entries. Products and constant multiples of functions are taken in the usual sense. For $z \in \mathfrak{H}$ write $\mathsf{r} = \exp(\pi i z)$.

Let $k$ be an even integer, let $\varepsilon$ be $1$ or $-1$, and let $f : \mathfrak{H} \to \mathbb{C}$ be holomorphic. Suppose that $f(z + 2) = f(z)$ and $f(-1/z) = \varepsilon z^k f(z)$ for every $z \in \mathfrak{H}$. Put $f_1 = f|_kT$, $f_2 = f|_k(TS)$ and $F = f f_1 f_2$. That is, $f_1(z) = f(z + 1)$, $f_2(z) = z^{-k} f(1 - 1/z)$ and $F(z) = f(z)\,f_1(z)\,f_2(z)$. The following hold.

(1) (The three functions are carried to one another) $f|_kT = f_1$, $f|_kS = \varepsilon f$, $f_1|_kT = f$, $f_1|_kS = f_2$, $f_2|_kT = \varepsilon f_2$ and $f_2|_kS = f_1$.

(2) (Transformation of the product) $F$ is holomorphic, $F|_{3k}T = \varepsilon F$ and $F|_{3k}S = \varepsilon F$. Therefore $F(z + 1)^2 = F(z)^2$ and $F(-1/z)^2 = z^{6k} F(z)^2$ for every $z \in \mathfrak{H}$.

(3) (Size) Suppose there are a positive real number $c$ and a real number $C$ such that $|f(z)| \le C\,|\mathsf{r}|$, $|f_1(z)| \le C\,|\mathsf{r}|$ and $|f_2(z)| \le C\,|\mathsf{r}|$ for every $z \in \mathfrak{H}$ with $\operatorname{Im} z \ge c$. Then $F^2 \in \mathbf{S}_{6k}$, and either $F^2$ is the zero function or $\operatorname{ord}_\infty(F^2) \ge 3$.

(4) (Small weight forces zero) If, in addition to the assumption of (3), $k$ is one of $0$, $2$, $4$, then $f$ is the zero function.
:::

## 직관

이 강의에서 "계수 몇 개가 $0$이면 영함수"라는 정리는 $z$를 $1$만큼 옮겨도 그대로인 함수에만 쓸 수 있습니다. 그런데 네 제곱수를 셀 때 만나는 함수는 $2$만큼 옮겨야 제자리로 돌아옵니다. 이 틈을 메우는 것이 이 보조정리입니다.

$f$를 $1$만큼 옮긴 $f_1$은 $f$와 다른 함수일 수 있습니다. 거기에 $-1/z$를 넣으면 셋째 함수 $f_2$가 나옵니다. 여기서 멈춥니다. (1)의 표를 보면 $T$는 $f$와 $f_1$을 맞바꾸고 $f_2$를 $\varepsilon$배 하며, $S$는 $f_1$과 $f_2$를 맞바꾸고 $f$를 $\varepsilon$배 합니다. 셋을 모두 곱하면 자리가 바뀌어도 곱은 그대로이고 부호 $\varepsilon$만 남습니다. 제곱하면 그것도 사라집니다.

크기를 셈해 봅시다. 세 함수가 저마다 $|\mathsf{r}|$ 정도로 작으면 $F^2$은 $|\mathsf{r}|^6 = |q|^3$ 정도로 작습니다. 여기서 $q = \mathsf{r}^2$입니다. 곧 $F^2$의 $q$-전개는 $q^3$부터 시작합니다. 그런데 무게 $6k$인 모듈러 형식이 영함수가 아니면 $q$-전개가 $q^{k/2}$이나 그 앞에서 시작해야 합니다. $k \le 4$이면 $k/2 \le 2 < 3$이라 두 요구가 부딪치고, $F$가 영함수일 수밖에 없습니다. 세 함수 가운데 하나가 영함수이면 나머지도 그것을 옮긴 것이므로 모두 영함수입니다.

## 증명

:::idea
행렬의 등식 $TST = -ST^{-1}S$로 $f_2|_kT$를 구한다. 곱의 제곱은 모듈러 형식이 되고, $\infty$에서의 차수가 무게가 허락하는 것보다 커서 영함수이다.
:::

:::hint
$f(z + 2) = f(z)$이면 $f|_kT^{-1}$과 $f|_kT$는 같은 함수입니다.
:::

:::hint
$k$가 짝수이면 $f|_k(-\gamma) = f|_k\gamma$입니다. 행렬을 부호까지 정확히 곱해 보세요.
:::

:::hint
정칙함수 둘의 곱이 영함수일 때, 한쪽이 어떤 점에서 $0$이 아니면 그 점 둘레의 원판에서도 $0$이 아닙니다.
:::

:::proof
[[weight-k-transformation|무게 k 의 변환]]의 진술 (1), …, (6)을 변환 (1), …, 변환 (6)으로 적는다. 변환 (1)의 $(f|_k\gamma)|_k\delta = f|_k(\gamma\delta)$는 따로 말하지 않고 쓴다. [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 (1)에 의해 $TS = \begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}$이고, [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (8)에 의해 $T \cdot z = z + 1$, $T^2 \cdot z = z + 2$, $S \cdot z = -1/z$이며 $(TS) \cdot z = T \cdot (S \cdot z) = 1 - 1/z$이다. $T$와 $T^2$의 아랫줄은 $(0, 1)$, $S$와 $TS$의 아랫줄은 $(1, 0)$이므로 진술에 적은 $f_1$과 $f_2$의 식은 정의와 같고, 가정 두 줄은
$$
f|_kT^2 = f, \qquad f|_kS = \varepsilon f
$$
라는 말이다.

**1의 증명.** 첫 줄의 두 등식은 $f_1$의 정의와 가정이고, $f_1|_kT = f|_kT^2 = f$, $f_1|_kS = f|_k(TS) = f_2$이다.

($f_2|_kS$) $S^2 = -I_2$이므로 $TS \cdot S = -T$이다. $k$가 짝수이므로 변환 (2)에 의해
$$
f_2|_kS = f|_k(-T) = (-1)^k f|_kT = f_1
$$
이다.

($f_2|_kT$) [[matrix-product|행렬의 곱]]을 셈한다.
$$
\begin{aligned}
TS \cdot T &= \begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} \\
&= \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}, \\
S T^{-1} &= \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix} \\
&= \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}, \\
S T^{-1} \cdot S &= \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \\
&= \begin{pmatrix} -1 & 0 \\ -1 & -1 \end{pmatrix}
\end{aligned}
$$
그러므로 $TST = -ST^{-1}S$이다. 또 $f|_kT^2 = f$의 양변을 $T^{-1}$로 변환하면 $f|_kT = f|_kT^{-1}$이다. $k$가 짝수인 것과 변환 (2), (3)의 (i)을 쓰면
$$
\begin{aligned}
f_2|_kT &= f|_k(TST) \\
&= f|_k(-ST^{-1}S) \\
&= f|_k(ST^{-1}S) \\
&= \bigl((f|_kS)|_kT^{-1}\bigr)|_kS \\
&= \varepsilon\,(f|_kT^{-1})|_kS \\
&= \varepsilon\,(f|_kT)|_kS = \varepsilon f_2
\end{aligned}
$$
이다.

**2의 증명.** 변환 (4)에 의해 $f_1$과 $f_2$는 정칙함수이므로 $F$도 정칙함수이다([[complex-derivative-rules|복소 미분의 법칙]]의 (2)). 변환 (3)의 (ii)를 두 번 쓰고 이 항목의 (1)을 넣으면
$$
\begin{aligned}
F|_{3k}T &= (f|_kT)(f_1|_kT)(f_2|_kT) \\
&= f_1 \cdot f \cdot \varepsilon f_2 = \varepsilon F, \\
F|_{3k}S &= (f|_kS)(f_1|_kS)(f_2|_kS) \\
&= \varepsilon f \cdot f_2 \cdot f_1 = \varepsilon F
\end{aligned}
$$
이다. 다시 변환 (3)의 (ii)에 의해 $F^2|_{6k}T = (F|_{3k}T)^2 = \varepsilon^2 F^2 = F^2$이고 같은 셈으로 $F^2|_{6k}S = F^2$이다. 변환 (6)에 의해 이것은 진술의 두 등식이다.

**3의 증명.** (2)에 의해 $F^2$은 무게 $6k$에 대한 (M1)과 (M2)를 만족한다. $\operatorname{Im} z \ge c$이면
$$
\begin{aligned}
|F(z)^2| &= |f(z)|^2\,|f_1(z)|^2\,|f_2(z)|^2 \\
&\le C^6\,|\mathsf{r}|^6
\end{aligned}
$$
이다. $|\mathsf{r}| < 1$이므로([[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (1)) $|F(z)^2| \le C^6$이고, $F^2$은 $\infty$에서 유계이다. 곧 (M3)도 성립하고 $F^2 \in \mathbf{M}_{6k}$이다. 특히 $F^2$은 $q$-전개를 갖는다. $q = \exp(2\pi i z) = \mathsf{r}^2$이므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]) $\operatorname{Im} z \ge c$에서
$$
|q^{-3}F(z)^2| = |\mathsf{r}|^{-6}\,|F(z)^2| \le C^6
$$
이다. 곧 $z$에서의 값이 $q^{-3}F(z)^2$인 함수는 $\infty$에서 유계이다. [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (4)에서 $m = 3$으로 두면 (ii)가 성립하므로 (i)도 성립하고, $F^2$의 $0$번째, $1$번째, $2$번째 계수는 모두 $0$이다. $0$번째 계수가 $0$이므로 $F^2 \in \mathbf{S}_{6k}$이다. $F^2$이 영함수가 아니면 같은 항목의 (5)의 (i)에 의해 $\operatorname{ord}_\infty(F^2) \ge 3$이다.

**4의 증명.** ($F^2$은 영함수) $k$가 $0$, $2$, $4$이면 $6k$는 $0$ 이상이고 [[floor-function|바닥]] $\lfloor 6k/12 \rfloor = k/2$는 $0$, $1$, $2$이다. $F^2 \in \mathbf{M}_{6k}$가 영함수가 아니면 [[first-coefficients-determine-modular-form|처음 몇 계수가 모듈러 형식을 정한다]]의 (1)에 의해 $\operatorname{ord}_\infty(F^2) \le 2$이고, 이것은 (3)과 어긋난다. 따라서 $F^2$은 영함수이고, 복소수의 제곱이 $0$이면 그 수가 $0$이므로 $F$도 영함수이다.

(곱이 영함수이면 한 인수가 영함수) $g$, $h : \mathfrak{H} \to \mathbb{C}$가 정칙함수이고 $gh$가 영함수이며 $g(w) \ne 0$인 $w \in \mathfrak{H}$가 있다고 하자. [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (i)에 의해 실수 $r > 0$이 있어 $B(w, r) \subseteq \mathfrak{H}$이고 $B(w, r)$ 위에서 $g$는 $0$이 아니다. 따라서 $B(w, r)$ 위에서 $h$는 $0$이다. $\mathfrak{H}$는 영역이므로([[upper-half-plane|상반평면]]의 (1)) [[identity-theorem|일치 정리]]의 (3)에 의해 $h$는 영함수이다. 그러므로 $gh$가 영함수이면 $g$나 $h$가 영함수이다.

($f$는 영함수) 이 사실을 두 번 쓰면 $f$, $f_1$, $f_2$ 가운데 적어도 하나가 영함수이다. $f$가 영함수이면 끝났다. $f_1 = f|_kT$가 영함수이면 $f = f_1|_kT^{-1}$이고, 영함수를 변환한 것은 영함수이므로 $f$는 영함수이다. $f_2 = f|_k(TS)$가 영함수이면 $f = f_2|_k(TS)^{-1}$이므로 $f$는 영함수이다.
:::

## 예시와 반례

:::example[1만큼 옮겨도 그대로인 함수]
$f \in \mathbf{M}_k$이면 $f|_kT = f$이고 $f|_kS = f$이므로 가정이 $\varepsilon = 1$로 성립하고 $f_1 = f_2 = f$, $F = f^3$입니다. 이때 (3)의 가정은 $|f(z)| \le C|\mathsf{r}|$이라는 말입니다. $f$가 영함수가 아니고 $\operatorname{ord}_\infty(f) = m$이면 $\operatorname{ord}_\infty(F^2) = 6m$입니다. (3)이 주는 것은 $6m \ge 3$, 곧 $m \ge 1$이고, 이것은 $f$가 첨점 형식이라는 말입니다.
:::

:::example[세타 함수의 네제곱]
$f = \mathbf{\Theta}^4$은 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (3)과 [[theta-fourth-power-under-s|세타 함수의 네제곱의 변환]]의 (1)에 의해 $k = 2$, $\varepsilon = -1$로 가정을 만족합니다. (2)에 의해 $F^2$은 무게 $12$의 규칙을 지킵니다. $f$와 $f_1$은 허수부가 클 때 $1$에 가까우므로 (3)의 가정은 성립하지 않습니다. $\mathbf{\Theta}^4$은 영함수가 아니므로, 가정이 성립했다면 (4)와 어긋났을 것입니다.
:::

:::counterexample[(4)에서 k = 6 을 허락하기]
$g = \mathbf{\Theta}^4$에서 만든 세 함수의 곱을 $G = g\,g_1\,g_2$라 합시다. 위의 예시와 (2)에 의해 $G|_6T = -G$, $G|_6S = -G$이므로, $G$는 $k = 6$, $\varepsilon = -1$로 이 항목의 가정을 만족합니다. $G$에서 만든 세 함수는 $G$, $-G$, $G$입니다. [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (7)과 [[theta-at-the-cusp-one|1 가까이에서의 세타 함수]]의 (4)에 의해 $\operatorname{Im} z \ge 1$에서 $g$와 $g_1$은 유계이고 $g_2$는 $|\mathsf{r}|$의 상수배 이하이므로 (3)의 크기 가정도 성립합니다. 그런데 $G$는 영함수가 아닙니다. $g$가 영함수가 아니고 $g_1$, $g_2$는 $g$를 변환한 것이라 증명의 마지막 두 문단에 의해 곱도 영함수가 아니기 때문입니다. $k = 6$에서는 $\lfloor 6k/12 \rfloor = 3$이라 $\operatorname{ord}_\infty(F^2) \ge 3$과 부딪치지 않습니다.
:::

:::counterexample[f 와 f₁ 의 크기만 가정하기]
$g = \mathbf{\Theta}^4$과 그 변환 $g_1$, $g_2$로 $k = 4$인 함수 $f = g_1 g_2$를 만듭니다. (1)의 표를 $g$에 쓰면($\varepsilon = -1$)
$$
\begin{aligned}
f|_4S &= g_2 g_1 = f, \\
f_1 = f|_4T &= g \cdot (-g_2) = -g g_2, \\
f|_4T^2 &= -g_1 \cdot (-g_2) = f, \\
f_2 = f_1|_4S &= -(-g)\,g_1 = g g_1
\end{aligned}
$$
입니다. $\operatorname{Im} z \ge 1$에서 $g$와 $g_1$은 유계이고 $g_2$는 $|\mathsf{r}|$의 상수배 이하이므로 $f$와 $f_1$은 $|\mathsf{r}|$의 상수배로 눌립니다. 그러나 $f_2 = g g_1$은 허수부가 커지면 $1$에 가까워집니다. $f$는 영함수가 아닙니다. (4)를 쓰려면 $1$ 가까이에서의 크기인 $f_2$까지 살펴야 합니다.
:::

## 확인 질문

:::check[$F$ 대신 $F^2$을 쓰는 까닭은 무엇입니까?]
$\varepsilon = -1$이면 $F|_{3k}T = -F$이므로 $F$는 $1$만큼 옮길 때 부호가 바뀝니다. 그러면 $F$는 영함수가 아닌 한 $q$-전개를 갖지 않고 $\mathbf{M}_{3k}$의 원소도 아닙니다. 제곱하면 부호가 사라집니다. $\varepsilon = 1$일 때는 $F$ 자신이 무게 $3k$의 규칙을 지키지만, 두 경우를 한꺼번에 다루려고 제곱을 씁니다.
:::

:::check[(3)의 가정에서 $C$는 $k$나 $f$에 따라 달라도 됩니까?]
됩니다. $c$와 $C$는 주어진 $f$에 대해 있기만 하면 됩니다. 증명에서 $C$는 $|F(z)^2| \le C^6|\mathsf{r}|^6$의 상수로만 쓰이고, $\operatorname{ord}_\infty(F^2) \ge 3$이라는 결론에는 $|\mathsf{r}|$의 지수 $6$만 남습니다.
:::
