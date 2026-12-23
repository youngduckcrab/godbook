---
title: 헤케 작용소
title_en: Hecke Operators
aliases: [헤케 작용소 𝐓_p, 소수 p 의 헤케 작용소, Hecke operator]
kind: theorem
field: number-theory
msc: ["11F25", "11F11"]
level: undergrad
proof: full
summary: "소수 p 마다 무게 k 인 모듈러 형식 f 에서 f(pz) 와 f((z + b)/p) (b = 0, …, p − 1) 의 값 p + 1 개를 모아 새 함수 𝐓_p f 를 만든다. z 를 z + 1 이나 −1/z 로 바꾸면 이 항들은 서로 자리를 바꿀 뿐이므로 𝐓_p f 도 무게 k 인 모듈러 형식이고, 첨점 형식은 첨점 형식으로 간다."
requires: [modular-form, upper-half-plane, q-expansion, prime-number, products-of-modular-forms, linear-maps-over-a-field, complex-finite-sum, power-of-a-complex-number, complex-derivative-rules, inverse-pairing-modulo-p, moebius-action-on-upper-half-plane, absolutely-summable-complex-function, operations-on-q-expansions, cusp-forms-are-multiples-of-discriminant, congruence-modulo-n, congruence-arithmetic, modulus-of-complex-number, complex-field, two-generators-of-sl2z]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "4절 Hecke Operators: Ramanujan's discoveries, p.32–33, Exercise 4.1, p.32–33"
    checked: original
    note: "출처는 작용소 T(n) 을 q-전개의 계수의 식으로 먼저 정하고, 소수 p 에서 이 항목의 정의와 같은 식 p^{k−1}F(pτ) + (1/p)ΣF((τ + j)/p) 를 이끌어낸다. 이 항목은 그 식을 정의로 삼고, 계수의 식은 다음 항목에 둔다. 모듈러 형식이 된다는 것은 출처도 τ + 1 과 −1/τ 두 변환에서 살피면 된다고 하고 셈은 적지 않는다. (1)의 증명은 그 셈을 적은 것이다. Exercise 4.1 은 합성수까지 포함한 T(n) 을 같은 꼴의 식으로 쓰게 한다. p.32 는 상수항이 σ_{k−1}(n) 배가 된다는 것에서 첨점 형식이 첨점 형식으로 간다는 것을 얻고, n = p 이면 (3)의 식이다."
  - ref: stein-modular-forms
    loc: "2.4절 Hecke Operators, Definition 2.26, p.22, Proposition 2.28, p.23, Corollary 2.32 와 Remark 2.33, p.25; 8.3절 Hecke Operators, p.128"
    checked: original
    note: "출처의 정의는 ad = n, 0 ≤ b < d 인 행렬 (a, b; 0, d) 전체 위의 합이다. n 이 소수 p 이면 행렬이 (p, 0; 0, 1) 과 (1, b; 0, p) 이고, 행렬식의 k − 1 제곱을 곱하는 출처의 약속에서 이 항목의 식이 된다. Proposition 2.28 은 SL₂(ℤ) 의 원소를 곱하면 이 행렬들이 왼쪽에서 곱한 SL₂(ℤ) 의 원소를 빼고 자리를 바꾼다는 것으로 증명한다. (1)의 증명은 같은 생각을 S 와 T 에서 식으로 적은 것이다. Remark 2.33 은 (3)의 첨점 형식에 관한 말이다. p.128 은 부분군의 수준 N 을 p 가 나누지 않으면(SL₂(ℤ) 는 N = 1) 행렬 p + 1 개를 더한다고 적고, 이 행렬들이 ℤ × ℤ 의 지표 p 인 부분군 p + 1 개에 대응한다고 말한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{M}_k$와 $\mathbf{S}_k$는 [[modular-form|모듈러 형식과 첨점 형식]], 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], $f(\infty)$는 [[q-expansion|주기함수의 q-전개]], 소수는 [[prime-number|소수]]의 것이다. $\mathbf{M}_k$와 $\mathbf{S}_k$는 [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (1)에 의해 $\mathbb{C}$ 위의 벡터공간이다. 선형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], $0$부터의 합은 [[complex-finite-sum|복소수의 유한 합]], $0$이 아닌 수의 정수 거듭제곱은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 것이다.

$k$를 정수, $p$를 소수라 하자. $z \in \mathfrak{H}$이고 $b$가 정수이면 $pz$와 $(z + b)/p$는 $\mathfrak{H}$의 점이다(상반평면의 (3)).

**헤케 작용소.** $f \in \mathbf{M}_k$에 대하여 $z \in \mathfrak{H}$에서의 값이
$$
\begin{aligned}
(\mathbf{T}_p f)(z) &= p^{k-1} f(pz) \\
&\quad + \frac{1}{p} \sum_{b=0}^{p-1} f\Bigl(\frac{z + b}{p}\Bigr)
\end{aligned}
$$
인 함수를 $\mathbf{T}_p f : \mathfrak{H} \to \mathbb{C}$로 쓴다. $f$에서의 값이 $\mathbf{T}_p f$인 함수 $\mathbf{T}_p$를 무게 $k$의 **헤케 작용소**(Hecke operator)라 한다. $f$가 영함수가 아니면 $k$는 $f$로 정해지고(모듈러 형식과 첨점 형식의 (4)), $f$가 영함수이면 $\mathbf{T}_p f$는 $k$와 상관없이 영함수이다. 그래서 기호에 $k$를 적지 않는다.

1. (모듈러 형식) $f \in \mathbf{M}_k$이면 $\mathbf{T}_p f \in \mathbf{M}_k$이다.
2. (선형) $\mathbf{T}_p : \mathbf{M}_k \to \mathbf{M}_k$는 선형사상이다.
3. (상수항과 첨점 형식) $f \in \mathbf{M}_k$이면
   $$
   (\mathbf{T}_p f)(\infty) = (1 + p^{k-1})\,f(\infty)
   $$
   이다. 따라서 $f \in \mathbf{S}_k$이면 $\mathbf{T}_p f \in \mathbf{S}_k$이고, $\mathbf{T}_p$를 $\mathbf{S}_k$로 제한한 함수 $\mathbf{S}_k \to \mathbf{S}_k$도 선형사상이다. 이것도 $\mathbf{T}_p$로 쓴다.
:::

:::english
$\mathbf{M}_k$ and $\mathbf{S}_k$ are those of the entry on modular forms and cusp forms, the upper half-plane $\mathfrak{H}$ is that of the entry on the upper half-plane, $f(\infty)$ that of the entry on the $q$-expansion of a periodic function, and prime numbers are those of the entry on prime numbers. By (1) of the entry on spaces and products of modular forms, $\mathbf{M}_k$ and $\mathbf{S}_k$ are vector spaces over $\mathbb{C}$. Linear maps are those of the entry on linear maps over a field, sums starting at $0$ those of the entry on finite sums of complex numbers, and integer powers of nonzero numbers those of the entry on powers of a complex number.

Let $k$ be an integer and $p$ a prime number. If $z \in \mathfrak{H}$ and $b$ is an integer, then $pz$ and $(z + b)/p$ are points of $\mathfrak{H}$ (by (3) of the entry on the upper half-plane).

**Hecke operators.** For $f \in \mathbf{M}_k$, we write $\mathbf{T}_p f : \mathfrak{H} \to \mathbb{C}$ for the function whose value at $z \in \mathfrak{H}$ is
$$
\begin{aligned}
(\mathbf{T}_p f)(z) &= p^{k-1} f(pz) \\
&\quad + \frac{1}{p} \sum_{b=0}^{p-1} f\Bigl(\frac{z + b}{p}\Bigr).
\end{aligned}
$$
The function $\mathbf{T}_p$ whose value at $f$ is $\mathbf{T}_p f$ is called the **Hecke operator** of weight $k$. If $f$ is not the zero function, then $k$ is determined by $f$ (by (4) of the entry on modular forms and cusp forms), and if $f$ is the zero function, then $\mathbf{T}_p f$ is the zero function regardless of $k$. For this reason $k$ is omitted from the notation.

1. (Modular forms) If $f \in \mathbf{M}_k$, then $\mathbf{T}_p f \in \mathbf{M}_k$.
2. (Linearity) $\mathbf{T}_p : \mathbf{M}_k \to \mathbf{M}_k$ is a linear map.
3. (Constant term and cusp forms) If $f \in \mathbf{M}_k$, then
   $$
   (\mathbf{T}_p f)(\infty) = (1 + p^{k-1})\,f(\infty).
   $$
   Hence $f \in \mathbf{S}_k$ implies $\mathbf{T}_p f \in \mathbf{S}_k$, and the restriction $\mathbf{S}_k \to \mathbf{S}_k$ of $\mathbf{T}_p$ to $\mathbf{S}_k$ is also a linear map. It is denoted by $\mathbf{T}_p$ as well.
:::

## 직관

모듈러 형식 $f$에서 새 모듈러 형식을 만들고 싶습니다. $z$를 $pz$로 바꾸거나 $p$로 나누는 것이 먼저 떠오르지만, 그렇게 얻은 함수 하나만으로는 $z$를 $-1/z$로 바꿀 때의 규칙이 지켜지지 않을 수 있습니다. $f(pz)$는 $f(z/p)$가 든 식으로 바뀌고, $f(z/p)$는 $f(pz)$가 든 식으로 바뀝니다. 또 $z$를 $z + 1$로 바꾸면 $f(z/p)$는 $f((z + 1)/p)$가 됩니다.

그래서 서로 바뀌는 것을 모두 모읍니다. $f(pz)$ 하나와 $f((z + b)/p)$ 꼴의 $p$개, 합쳐서 $p + 1$개입니다. $z$를 $z + 1$이나 $-1/z$로 바꾸면 이 $p + 1$개는 알맞은 인수가 붙은 채 자리만 바꿉니다. 자리를 바꾸어도 합은 그대로이므로 합은 다시 모듈러 형식입니다. 첫 항에 붙은 $p^{k-1}$과 나머지에 붙은 $1/p$은 $-1/z$로 바꿀 때 나오는 인수가 꼭 $z^k$으로 맞아떨어지게 하는 수입니다.

## 증명

:::idea
$z$를 $z + 1$로 바꾸면 $b$가 $b + 1$로 밀린다. $z$를 $-1/z$로 바꾸면 $f(pz)$와 $b = 0$인 항이 서로 바뀌고, $1 \le b \le p - 1$인 항들은 저희끼리 바뀐다.
:::

:::hint
$b = 0$인 항에서 $-1/z$를 넣으면 $f(-1/(pz))$이다. $f$에 대한 등식을 점 $pz$에서 쓴다.
:::

:::hint
$1 \le b \le p - 1$이면 $\dfrac{1}{p}\Bigl(-\dfrac{1}{z} + b\Bigr)$를 $\gamma \cdot \dfrac{z + b'}{p}$로 쓸 수 있는 $\gamma \in SL_2(\mathbb{Z})$와 정수 $b'$을 찾는다. $\gamma$의 성분이 정수이려면 $bb'$은 법 $p$로 무엇과 합동이어야 하는가?
:::

:::proof
**1의 증명.** $g = \mathbf{T}_p f$라 하고 모듈러 형식과 첨점 형식의 정의의 (M1)–(M3)을 확인한다. $z$에서의 값이 $pz$, $(z + b)/p$인 함수는 정칙함수이고 $\mathfrak{H}$의 점을 $\mathfrak{H}$의 점으로 보내므로, [[complex-derivative-rules|복소 미분의 법칙]]의 (1)과 (5)에 의해 $g$는 정칙함수이다. (M1)이 성립한다.

$z$를 $z + 1$로 바꾸자. $f(z + 1) = f(z)$를 $p$번 쓰면 $f(p(z + 1)) = f(pz + p) = f(pz)$이다. 또
$$
\begin{aligned}
&\sum_{b=0}^{p-1} f\Bigl(\frac{z + 1 + b}{p}\Bigr) \\
&\quad = \sum_{b=1}^{p-1} f\Bigl(\frac{z + b}{p}\Bigr) + f\Bigl(\frac{z}{p} + 1\Bigr) \\
&\quad = \sum_{b=0}^{p-1} f\Bigl(\frac{z + b}{p}\Bigr)
\end{aligned}
$$
이다(복소수의 유한 합의 (2), (3), (8)). 따라서 $g(z + 1) = g(z)$이다.

$z$를 $-1/z$로 바꾸자. $f(-1/w) = w^k f(w)$를 $w = z/p$와 $w = pz$에서 쓰면
$$
\begin{aligned}
p^{k-1} f\Bigl(p \cdot \frac{-1}{z}\Bigr) &= p^{k-1}\Bigl(\frac{z}{p}\Bigr)^k f\Bigl(\frac{z}{p}\Bigr) \\
&= z^k \cdot \frac{1}{p}\,f\Bigl(\frac{z}{p}\Bigr), \\
\frac{1}{p}\,f\Bigl(\frac{-1}{pz}\Bigr) &= \frac{1}{p}\,(pz)^k f(pz) \\
&= z^k \cdot p^{k-1} f(pz)
\end{aligned}
$$
이다. 곧 첫 항은 $z^k$을 곱한 $b = 0$인 항이 되고, $b = 0$인 항은 $z^k$을 곱한 첫 항이 된다.

$1 \le b \le p - 1$이라 하자. [[inverse-pairing-modulo-p|법 p에서 역원의 짝]]의 (1)에 의해 $bb^* \equiv 1 \pmod p$인 $b^* \in \{1, \dots, p - 1\}$이 하나 있다. $b' = p - b^*$으로 두면 $b' \in \{1, \dots, p - 1\}$이고 $bb' \equiv -1 \pmod p$이다. $\{1, \dots, p - 1\}$의 원소 $c$가 $bc \equiv -1 \pmod p$이면 $b(p - c) \equiv 1 \pmod p$이므로 $p - c = b^*$이고 $c = b'$이다. 곧 $b'$은 이 조건으로 하나로 정해진다. 조건은 $b$와 $b'$을 바꾸어도 같으므로 $(b')' = b$이고, $b$에서의 값이 $b'$인 함수는 $\{1, \dots, p - 1\}$에서 자기 자신으로의 전단사이다. $p = 2$이면 $1' = 1$이다.

$1 + bb'$은 $p$의 배수이므로
$$
\gamma = \begin{pmatrix} b & -\dfrac{1 + bb'}{p} \\ p & -b' \end{pmatrix}
$$
의 성분은 정수이고, 행렬식은 $-bb' + (1 + bb') = 1$이다. $\gamma \in SL_2(\mathbb{Z})$이다. $w = (z + b')/p$로 두면 $pw = z + b'$이므로 분모는 $pw - b' = z$이고, 분자는
$$
\begin{aligned}
&bw - \frac{1 + bb'}{p} \\
&\quad = \frac{bz + bb' - 1 - bb'}{p} \\
&\quad = \frac{bz - 1}{p}
\end{aligned}
$$
이다. 따라서 $\gamma \cdot w = \dfrac{bz - 1}{pz} = \dfrac{1}{p}\Bigl(-\dfrac{1}{z} + b\Bigr)$이고([[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 정의), 모듈러 형식과 첨점 형식의 (1)에 의해
$$
f\Bigl(\frac{-1/z + b}{p}\Bigr) = z^k f\Bigl(\frac{z + b'}{p}\Bigr)
$$
이다. $1 \le b \le p - 1$에서 더하면 전단사로 첨자를 옮겨([[absolutely-summable-complex-function|복소수값 함수의 합]]의 (1)의 (iii)과 (4))
$$
\begin{aligned}
&\sum_{b=1}^{p-1} f\Bigl(\frac{-1/z + b}{p}\Bigr) \\
&\quad = z^k \sum_{b=1}^{p-1} f\Bigl(\frac{z + b}{p}\Bigr)
\end{aligned}
$$
이다. 세 결과를 더하면 $g(-1/z) = z^k g(z)$이고 (M2)가 성립한다.

$f$가 $\infty$에서 유계이므로 실수 $Y > 0$과 $M$이 있어 $\operatorname{Im} w \ge Y$이면 $|f(w)| \le M$이다. $\operatorname{Im} z \ge pY$이면 $\operatorname{Im}(pz) = p \operatorname{Im} z \ge Y$이고 $\operatorname{Im}((z + b)/p) = (\operatorname{Im} z)/p \ge Y$이므로
$$
\begin{aligned}
|g(z)| &\le p^{k-1}M + \frac{1}{p} \cdot pM \\
&= (p^{k-1} + 1)M
\end{aligned}
$$
이다. (M3)이 성립한다.

**2의 증명.** (1)에 의해 값은 $\mathbf{M}_k$의 원소이다. $f_1$, $f_2 \in \mathbf{M}_k$이고 $c$가 복소수이면 정의의 식과 유한 합의 선형성(복소수의 유한 합의 (4), (8))에서 $\mathbf{T}_p(f_1 + f_2) = \mathbf{T}_p f_1 + \mathbf{T}_p f_2$이고 $\mathbf{T}_p(cf_1) = c\,\mathbf{T}_p f_1$이다.

**3의 증명.** $\varepsilon$을 양의 실수라 하자. 주기함수의 q-전개의 (6)의 (iii)에 의해 실수 $Y > 0$이 있어 $\operatorname{Im} w \ge Y$이면 $|f(w) - f(\infty)| < \varepsilon$이고 $|(\mathbf{T}_p f)(w) - (\mathbf{T}_p f)(\infty)| < \varepsilon$이다. $z = ipY$이면 $pz$와 $(z + b)/p$의 허수부는 $Y$ 이상이다. $p$개의 $b$에 대한 $f(\infty)/p$의 합은 $f(\infty)$이므로
$$
\begin{aligned}
&\bigl|(\mathbf{T}_p f)(z) - (1 + p^{k-1})f(\infty)\bigr| \\
&\quad \le (p^{k-1} + 1)\,\varepsilon
\end{aligned}
$$
이고, 따라서 $|(\mathbf{T}_p f)(\infty) - (1 + p^{k-1})f(\infty)| \le (p^{k-1} + 2)\,\varepsilon$이다. $\varepsilon$은 아무 양의 실수이므로 왼쪽은 $0$이다. $f(\infty) = 0$이면 $(\mathbf{T}_p f)(\infty) = 0$이고, $\mathbf{S}_k$는 $\mathbf{M}_k$의 부분공간이므로 나머지가 따른다.
:::

## 예시와 반례

:::example[$p = 2$일 때 세 항의 자리바꿈]
$$
\begin{aligned}
(\mathbf{T}_2 f)(z) &= 2^{k-1} f(2z) + \frac12\,f\Bigl(\frac{z}{2}\Bigr) \\
&\quad + \frac12\,f\Bigl(\frac{z + 1}{2}\Bigr)
\end{aligned}
$$
입니다. $z$를 $z + 1$로 바꾸면 뒤의 두 항이 서로 바뀝니다. $z$를 $-1/z$로 바꾸면 앞의 두 항이 $z^k$을 곱한 채 서로 바뀌고, 셋째 항은 $z^k$을 곱한 자기 자신이 됩니다. $b = 1$이면 $b' = 1$이고 증명의 행렬은 $\begin{pmatrix} 1 & -1 \\ 2 & -1 \end{pmatrix}$입니다. 실제로 $w = (z + 1)/2$에서
$$
\frac{w - 1}{2w - 1} = \frac{(z - 1)/2}{z} = \frac12\Bigl(-\frac1z + 1\Bigr)
$$
입니다.
:::

:::example[무게 $0$의 상수함수]
$k = 0$이고 $f$의 값이 모두 $c$이면 $\mathbf{T}_p f$의 값은 모두 $p^{-1}c + \frac1p \cdot pc = (1 + p^{-1})c$입니다. (3)의 식에 $k = 0$을 넣은 것과 같습니다.
:::

:::counterexample[$\mathbf{\Delta}(2z)$ 하나만 쓴 함수]
$z$에서의 값이 $\mathbf{\Delta}(2z)$인 함수는 $q$-전개를 갖지만 무게 $12$인 모듈러 형식이 아닙니다. $q$-전개가 $q^2$에서 시작하므로([[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (3)) 상수항과 $q$의 계수가 $0$입니다. 이 함수가 $\mathbf{M}_{12}$의 원소라면 $\mathbf{S}_{12}$의 원소이고, $\mathbf{S}_{12}$의 원소 $g$는 $g = a_1(g)\,\mathbf{\Delta}$이므로([[cusp-forms-are-multiples-of-discriminant|첨점 형식은 Δ 의 배수]]의 (4)) 영함수여야 합니다. 그러나 $\mathbf{\Delta}$의 값은 $0$이 아닙니다. $a_1(g)$는 $g$의 $q$-전개에서 $q$의 계수입니다.
:::

## 확인 질문

:::check[$z$를 $z + 1$로 바꾸는 셈에서 무게 $k$를 썼는가?]
쓰지 않았습니다. $f(z + 1) = f(z)$만 썼습니다. 무게는 $z$를 $-1/z$로 바꿀 때 첫 항의 계수 $p^{k-1}$이 맞는 수인지를 정합니다.
:::

:::check[증명의 전단사에서 $p = 5$이면 $1, 2, 3, 4$는 어디로 가는가?]
$bb' \equiv -1 \pmod 5$이므로 $1$과 $4$가 서로 바뀌고, $2 \cdot 2 = 4$, $3 \cdot 3 = 9$는 $-1$과 합동이므로 $2$와 $3$은 제자리에 있습니다.
:::
