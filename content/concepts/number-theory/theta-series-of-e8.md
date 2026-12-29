---
title: "𝔏(E₈)의 세타 급수"
title_en: "The Theta Series of the Lattice of Type E₈"
aliases: [E₈ 격자의 세타 급수, theta series of E8, E8 theta function equals E4]
kind: theorem
field: number-theory
msc: ["11F27", "11H06", "11F11"]
level: undergrad
summary: "격자 𝔏(E₈) 의 세타 급수가 정규화한 무게 4 의 아이젠슈타인 급수와 같음을 증명한다. 근 격자 𝔏(Dₙ) 과 그것을 옮긴 집합 위의 합을 세타 함수의 거듭제곱으로 적고, 세타 함수의 변환 공식으로 모듈러 형식임을 보인다. 따라서 노름의 제곱이 2m 인 원소는 240 과 m 의 약수의 세제곱의 합을 곱한 개수만큼 있다."
proof: full
requires: [real-number-arithmetic, even-and-odd, divisibility, mathematical-induction, injective-surjective-bijective, number-of-elements-is-unique, definition-of-pi, complex-number, complex-field, power-of-a-complex-number, modulus-of-complex-number, complex-exponential-function, complex-derivative, continuity-of-complex-operations, absolutely-summable-complex-function, upper-half-plane, q-expansion, theta-function-on-upper-half-plane, theta-fourth-power-under-s, theta-at-the-cusp-one, divisor-power-sums, modular-form, modular-forms-of-small-weight, q-expansion-of-eisenstein-series, rn-identifications-and-concatenation, norm-in-inner-product-space, standard-basis, lattice-in-rn, dual-lattice, root-lattices-a-and-d, e8-lattice, theta-series-of-a-lattice]
sources:
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.4절 Theta Series and Modular Forms, p.7–8"
    checked: original
    note: "푸아송 합으로 짝수 유니모듈러 격자의 세타 급수가 모듈러 형식임을 설명하고, 모듈러 형식의 대수가 E₄ 와 E₆ 으로 생성되는 다항식환이라는 것을 말한 뒤 이 등식을 증명 없이 적는다. 처음 몇 계수 240, 2160, 6720 도 적는다. 이 항목은 푸아송 합을 쓰지 않고, 격자를 𝔏(D₈) 의 두 복사본으로 나누어 세타 함수의 여덟제곱의 변환 공식에서 모듈러 형식임을 얻는다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Remark 7, p.8–9"
    checked: original
    note: "(3)과 겹친다. E₈ 의 세타 함수가 무게 4 의 모듈러 형식이므로 E₄ 의 상수배이고, 상수항이 같아 E₄ 와 같다고 말한 뒤 노름의 제곱이 2 인 원소가 240 개임을 얻는다. 유니모듈러 격자의 세타 함수가 모듈러 형식이라는 것은 증명 없이 말한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 세타 함수 $\mathbf{\Theta}$는 [[theta-function-on-upper-half-plane|상반평면의 세타 함수]], 집합 위의 합은 [[absolutely-summable-complex-function|복소수값 함수의 합]], 무게 $k$인 모듈러 형식의 집합 $\mathbf{M}_k$는 [[modular-form|모듈러 형식]], $f(\infty)$는 [[q-expansion|주기함수의 q-전개]], $\mathbf{E}_4$는 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]], $\sigma_3$은 [[divisor-power-sums|약수의 거듭제곱의 합]]의 것이다. $\mathfrak{L}(\mathrm{D}_n)$은 [[root-lattices-a-and-d|근 격자]], $\mathfrak{L}(\mathrm{E}_8)$은 [[e8-lattice|𝔏(E₈)]], $\vartheta_{\mathfrak{L}}$과 $a_{\mathfrak{L}}(r)$은 [[theta-series-of-a-lattice|격자의 세타 급수]]의 것이다. $n \ge 2$인 정수에 대하여 $s = \frac{1}{2}(e_1 + \cdots + e_n)$으로 두고, $z \in \mathfrak{H}$에서
$$
\begin{aligned}
F_n(z) = \tfrac{1}{2}\Bigl(&\mathbf{\Theta}(z)^n + \mathbf{\Theta}(z + 1)^n \\
&+ \Bigl(\mathbf{\Theta}\Bigl(\frac{z}{4}\Bigr) - \mathbf{\Theta}(z)\Bigr)^n\Bigr)
\end{aligned}
$$
로 정한 함수를 $F_n : \mathfrak{H} \to \mathbb{C}$로 쓴다. 기호 $F_n$은 이 항목과 이것을 인용하는 곳에서만 쓴다.

다음이 성립한다. $z$는 $\mathfrak{H}$의 점이다.

1. (두 복사본 위의 합) $n \ge 2$이면 $x$에서의 값이 $\exp(\pi i \lVert x \rVert^2 z)$인 함수는 $\mathfrak{L}(\mathrm{D}_n)$과 $s + \mathfrak{L}(\mathrm{D}_n)$ 위에서 절대합가능하고
   $$
   \begin{aligned}
   &\sum_{x \in \mathfrak{L}(\mathrm{D}_n)} \exp(\pi i \lVert x \rVert^2 z) \\
   &\quad = \tfrac{1}{2}\bigl(\mathbf{\Theta}(z)^n + \mathbf{\Theta}(z + 1)^n\bigr), \\
   &\sum_{x \in s + \mathfrak{L}(\mathrm{D}_n)} \exp(\pi i \lVert x \rVert^2 z) \\
   &\quad = \tfrac{1}{2}\Bigl(\mathbf{\Theta}\Bigl(\frac{z}{4}\Bigr) - \mathbf{\Theta}(z)\Bigr)^n
   \end{aligned}
   $$
   이다. 두 집합은 서로소이고, 합집합 위의 합은 $F_n(z)$이다.
2. (모듈러 형식) $n$이 $8$의 배수이면 $F_n \in \mathbf{M}_{n/2}$이고 $F_n(\infty) = 1$이다.
3. ($\mathfrak{L}(\mathrm{E}_8)$의 세타 급수)
   $$
   \vartheta_{\mathfrak{L}(\mathrm{E}_8)} = F_8 = \mathbf{E}_4
   $$
   이다. 따라서 모든 자연수 $m$에서
   $$
   a_{\mathfrak{L}(\mathrm{E}_8)}(2m) = 240\,\sigma_3(m)
   $$
   이다. 곧 $\lVert x \rVert^2 = 2m$인 $x \in \mathfrak{L}(\mathrm{E}_8)$은 $240\,\sigma_3(m)$개이다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the theta function $\mathbf{\Theta}$, sums over a set, the set $\mathbf{M}_k$ of modular forms of weight $k$, the value $f(\infty)$, the series $\mathbf{E}_4$, the function $\sigma_3$, the lattices $\mathfrak{L}(\mathrm{D}_n)$ and $\mathfrak{L}(\mathrm{E}_8)$, and $\vartheta_{\mathfrak{L}}$ and $a_{\mathfrak{L}}(r)$ are as in the corresponding entries. For an integer $n \ge 2$ put $s = \frac{1}{2}(e_1 + \cdots + e_n)$ and let $F_n : \mathfrak{H} \to \mathbb{C}$ be the function given at $z \in \mathfrak{H}$ by
$$
\begin{aligned}
F_n(z) = \tfrac{1}{2}\Bigl(&\mathbf{\Theta}(z)^n + \mathbf{\Theta}(z + 1)^n \\
&+ \Bigl(\mathbf{\Theta}\Bigl(\frac{z}{4}\Bigr) - \mathbf{\Theta}(z)\Bigr)^n\Bigr).
\end{aligned}
$$
The symbol $F_n$ is used only in this entry and where it is cited.

The following hold, where $z$ is a point of $\mathfrak{H}$.

1. (Sums over the two copies) If $n \ge 2$, the function with value $\exp(\pi i \lVert x \rVert^2 z)$ at $x$ is absolutely summable on $\mathfrak{L}(\mathrm{D}_n)$ and on $s + \mathfrak{L}(\mathrm{D}_n)$, and
   $$
   \begin{aligned}
   &\sum_{x \in \mathfrak{L}(\mathrm{D}_n)} \exp(\pi i \lVert x \rVert^2 z) \\
   &\quad = \tfrac{1}{2}\bigl(\mathbf{\Theta}(z)^n + \mathbf{\Theta}(z + 1)^n\bigr), \\
   &\sum_{x \in s + \mathfrak{L}(\mathrm{D}_n)} \exp(\pi i \lVert x \rVert^2 z) \\
   &\quad = \tfrac{1}{2}\Bigl(\mathbf{\Theta}\Bigl(\frac{z}{4}\Bigr) - \mathbf{\Theta}(z)\Bigr)^n.
   \end{aligned}
   $$
   The two sets are disjoint, and the sum over their union is $F_n(z)$.
2. (Modular form) If $n$ is a multiple of $8$, then $F_n \in \mathbf{M}_{n/2}$ and $F_n(\infty) = 1$.
3. (The theta series of $\mathfrak{L}(\mathrm{E}_8)$) We have
   $$
   \vartheta_{\mathfrak{L}(\mathrm{E}_8)} = F_8 = \mathbf{E}_4.
   $$
   Hence for every natural number $m$
   $$
   a_{\mathfrak{L}(\mathrm{E}_8)}(2m) = 240\,\sigma_3(m).
   $$
   That is, there are exactly $240\,\sigma_3(m)$ elements $x \in \mathfrak{L}(\mathrm{E}_8)$ with $\lVert x \rVert^2 = 2m$.
:::

## 직관

$\mathfrak{L}(\mathrm{E}_8)$의 점 가운데 노름의 제곱이 $4$인 것을 직접 세려면 좌표의 모양을 여러 경우로 나누어야 합니다. $6$, $8$, $10$으로 가면 경우가 빠르게 늘어납니다. 그런데 답은 언제나 $240$에 약수의 세제곱의 합을 곱한 수입니다. 이 규칙은 점을 세는 방법에서 보이지 않고, 세타 급수가 좁은 공간에 갇혀 있다는 데서 나옵니다.

무게 $4$인 모듈러 형식은 상수배를 빼면 하나뿐입니다. 그러므로 세타 급수가 무게 $4$인 모듈러 형식이라는 것만 보이면 상수항 하나로 모든 계수가 정해집니다. 할 일은 두 변환 $z + 1$과 $-1/z$에서 함수가 어떻게 바뀌는지를 보는 것뿐입니다.

$F_n$의 세 항은 두 변환에서 서로 자리를 바꿉니다. $z$를 $z + 1$로 바꾸면 첫째와 둘째 항이 바뀌고, $z$를 $-1/z$로 바꾸면 둘째와 셋째 항이 바뀝니다. $n$이 $8$의 배수이면 이때 붙는 부호가 모두 사라져서 세 항의 합은 그대로 남습니다.

## 증명

:::idea
짝수점만 고르는 일은 $\mathbf{\Theta}(z)^n$과 $\mathbf{\Theta}(z + 1)^n$의 평균으로, 좌표가 모두 정수에 $\frac{1}{2}$을 더한 수인 점의 합은 홀수의 제곱만 모은 급수의 $n$제곱으로 적습니다. 그다음 $\mathbf{\Theta}$의 변환 공식을 항마다 씁니다.
:::

:::hint
$x$가 정수점일 때 좌표의 합이 짝수인 것과 $\lVert x \rVert^2$이 짝수인 것은 같은 말입니다.
:::

:::hint
$s + \mathbb{Z}^n$의 점에서 첫째 좌표의 부호를 바꾸면 좌표의 합은 홀수만큼 달라지고 노름은 그대로입니다.
:::

:::hint
셋째 항에 $z$ 대신 $-1/z$를 넣은 값은, $1$ 가까이에서의 공식을 점 $w = -1/z$에 쓰면 나옵니다.
:::

:::proof
"세타 ($n$)"은 [[theta-function-on-upper-half-plane]]의, "첨점 ($n$)"은 [[theta-at-the-cusp-one]]의, "합 ($n$)"은 [[absolutely-summable-complex-function]]의 번호이다. $\mathsf{r} = \exp(\pi i z)$로 쓰고, $\theta_3(z) = \mathbf{\Theta}(z/4) - \mathbf{\Theta}(z)$로 줄여 쓴다.

**1의 증명.** 근 격자의 (4)에 의해 두 집합은 모두 격자 $\mathfrak{L}(\mathrm{D}_n)^{*}$의 부분집합이므로, [[theta-series-of-a-lattice|격자의 세타 급수]]의 (1)과 합 (5)의 (i)에 의해 함수는 두 집합 위에서 절대합가능하다. $s + \mathfrak{L}(\mathrm{D}_n)$의 원소의 좌표는 정수가 아니므로 두 집합은 서로소이고, 합집합 위의 합은 두 합의 합이다. 남은 것은 두 등식이다.

(첫째 등식) $a$가 정수이면 $a^2$과 $a$의 홀짝은 같으므로, $x \in \mathbb{Z}^n$이 $\mathfrak{L}(\mathrm{D}_n)$에 드는 것은 정확히 $\lVert x \rVert^2$이 짝수일 때이다. 격자의 세타 급수의 (2)에 의해 왼쪽은 짝수 $m$에서의 $r_n(m)\,\mathsf{r}^m$의 합이고, 세타 (6)의 두 급수를 더해 $2$로 나눈 것과 같다.

(둘째 등식) $X = s + \mathbb{Z}^n$이라 하자. $X$의 원소 $x$에서 $x_1 + \cdots + x_n - n/2$는 정수이고, $x \in s + \mathfrak{L}(\mathrm{D}_n)$인 것은 정확히 이 정수가 짝수일 때이다. $x$의 첫째 좌표의 부호를 바꾸는 함수는 $X$에서 $X$로의 전단사이고, 노름을 바꾸지 않으며, 이 정수를 홀수 $2x_1$만큼 줄인다. 그러므로 이 함수는 $s + \mathfrak{L}(\mathrm{D}_n)$을 $X$에서의 여집합으로 보내는 전단사이고, 합 (4)와 (5)의 (i)에 의해 $s + \mathfrak{L}(\mathrm{D}_n)$ 위의 합은 $X$ 위의 합의 절반이다.

$Y = \frac{1}{2} + \mathbb{Z}$로 두면 $X$는 좌표가 모두 $Y$에 속하는 점 전체이다. $t \in Y$에 홀수 $2t$를 대응시키면
$$
\begin{aligned}
\sum_{t \in Y} \exp(\pi i t^2 z) &= \sum_{y\,\text{홀수}} \exp\Bigl(\frac{\pi i y^2 z}{4}\Bigr) \\
&= \theta_3(z)
\end{aligned}
$$
이다. 모든 정수 $y$ 위의 합은 $\mathbf{\Theta}(z/4)$이고, 짝수 $y = 2u$ 위의 합은 $\mathbf{\Theta}(z)$이기 때문이다. $X$ 위의 합이 $\theta_3(z)^n$이라는 것은 $n$에 대한 귀납법으로 얻는다. $n = 1$이면 방금 본 것이고, $n$에서 $n + 1$로 갈 때에는 $x \frown t$에서의 값이 $\exp(\pi i \lVert x \rVert^2 z)\exp(\pi i t^2 z)$이므로([[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4)의 (i), (iii)) 합 (6)의 (ii)와 (4)를 쓴다.

**2의 증명.** $n = 8h$라 하자. $n = 4 \cdot 2h$이므로 아래에서 지수가 $4$의 배수인 공식을 $m = 2h$로 쓰고, $(-1)^{2h} = 1$이며 $2m = 4h = n/2$이다.

(M1) $\mathbf{\Theta}$는 세타 (1)에 의해 정칙함수이고, $z + 1$과 $z/4$는 $\mathfrak{H}$에서 $\mathfrak{H}$로 가는 정칙함수이므로 $F_n$은 정칙함수이다.

(M2의 $z + 1$) 세타 (3)에 의해 $\mathbf{\Theta}(z + 2)^n = \mathbf{\Theta}(z)^n$이므로 첫째 항과 둘째 항은 서로 바뀐다. 첨점 (3)에 의해
$$
\begin{gathered}
\theta_3(z)^n = \bigl(16\,\mathsf{r}\,\beta(z)^4\bigr)^{2h}, \\
\beta(z) = \sum_{k=0}^{\infty} \mathsf{r}^{k(k+1)}
\end{gathered}
$$
이다. $z$를 $z + 1$로 바꾸면 $\mathsf{r}$은 $-\mathsf{r}$로 바뀐다. $k(k + 1)$은 짝수이므로 $\beta(z + 1) = \beta(z)$이고, $2h$가 짝수이므로 $\theta_3(z + 1)^n = \theta_3(z)^n$이다. 따라서 $F_n(z + 1) = F_n(z)$이다.

(M2의 $-1/z$) [[theta-fourth-power-under-s|세타 함수의 네제곱의 변환]]의 (2)와 첨점 (2)에 의해
$$
\begin{aligned}
\mathbf{\Theta}\Bigl(-\frac{1}{z}\Bigr)^n &= z^{n/2}\,\mathbf{\Theta}(z)^n, \\
\mathbf{\Theta}\Bigl(-\frac{1}{z} + 1\Bigr)^n &= z^{n/2}\,\theta_3(z)^n
\end{aligned}
$$
이다. 둘째 등식을 $z$ 대신 $w = -1/z$에 쓰면 $-1/w = z$이므로 $\mathbf{\Theta}(z + 1)^n = w^{n/2}\,\theta_3(w)^n$이다. $n/2$가 짝수이므로 $w^{n/2} = z^{-n/2}$이고
$$
\theta_3\Bigl(-\frac{1}{z}\Bigr)^n = z^{n/2}\,\mathbf{\Theta}(z + 1)^n
$$
이다. 세 등식을 더해 $2$로 나누면 $F_n(-1/z) = z^{n/2}F_n(z)$이다.

(M3과 상수항) $\operatorname{Im} z \ge 1$이라 하자. 세타 (7)과 첨점 (4)를 $c = 1$로 쓰면, $z$에 따르지 않는 실수 $C$와 $K$가 있어
$$
\begin{aligned}
|F_n(z) - 1| &\le \tfrac{1}{2}\bigl(2C|\mathsf{r}| + K^{2h}|\mathsf{r}|\bigr), \\
|\mathsf{r}| &= \exp(-\pi \operatorname{Im} z)
\end{aligned}
$$
이다. 따라서 $F_n$은 $\infty$에서 유계이고 $F_n \in \mathbf{M}_{n/2}$이다. 오른쪽은 $\operatorname{Im} z$가 커지면 $0$에 한없이 가까워지므로, [[q-expansion|주기함수의 q-전개]]의 (6)의 (iii)에 의해 $F_n(\infty) = 1$이다.

**3의 증명.** [[e8-lattice|𝔏(E₈)]]의 (1)에 의해 $\mathfrak{L}(\mathrm{E}_8)$은 $\mathfrak{L}(\mathrm{D}_8)$과 $s + \mathfrak{L}(\mathrm{D}_8)$의 합집합이므로 (1)에 의해 $\vartheta_{\mathfrak{L}(\mathrm{E}_8)} = F_8$이다. (2)에 의해 $F_8 \in \mathbf{M}_4$이고 $F_8(\infty) = 1$이므로 [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (3)에 의해 $F_8 = \mathbf{E}_4$이다.

$\mathfrak{L}(\mathrm{E}_8)$은 짝수 격자이므로 격자의 세타 급수의 (3)에 의해 $\vartheta_{\mathfrak{L}(\mathrm{E}_8)}$의 $q$-전개의 $m$번째 계수는 $a_{\mathfrak{L}(\mathrm{E}_8)}(2m)$이다. [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (5)에 의해 $m \ge 1$일 때 $\mathbf{E}_4$의 $m$번째 계수는 $240\,\sigma_3(m)$이다. $q$-전개의 계수는 하나로 정해지므로 둘은 같다.
:::

## 예시와 반례

:::example[처음 몇 개수]
$\sigma_3(1) = 1$, $\sigma_3(2) = 1 + 8 = 9$, $\sigma_3(3) = 1 + 27 = 28$이므로
$$
\begin{aligned}
\vartheta_{\mathfrak{L}(\mathrm{E}_8)}(z) = 1 &+ 240q + 2160q^2 \\
&+ 6720q^3 + \cdots
\end{aligned}
$$
입니다. $240$은 근계 $\Phi(\mathrm{E}_8)$의 원소의 개수와 맞습니다.
:::

:::example[노름의 제곱이 $4$인 $2160$개를 직접 세기]
정수 좌표인 것은 $\pm 2e_i$의 $16$개와, 좌표 넷이 $\pm 1$이고 나머지가 $0$인 $70 \cdot 16 = 1120$개입니다. 정수에 $\frac{1}{2}$을 더한 수가 좌표인 것은 하나가 $\pm\frac{3}{2}$이고 나머지 일곱이 $\pm\frac{1}{2}$입니다. 자리가 $8$가지, 부호가 $2^8$가지이고 그 가운데 절반이 좌표의 합의 조건을 만족하므로 $8 \cdot 128 = 1024$개입니다. 합은 $16 + 1120 + 1024 = 2160$입니다.
:::

:::counterexample[$n$이 $8$의 배수가 아니면]
$n = 4$이면 네제곱의 변환 공식에 부호가 붙어 $\mathbf{\Theta}(-1/z)^4 = -z^2\,\mathbf{\Theta}(z)^4$입니다. $F_4(\infty)$에 해당하는 극한은 $1$이므로 $F_4$는 영함수가 아닙니다. 그런데 [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (4)에 의해 $\mathbf{M}_2 = \{0\}$이므로 $F_4$는 무게 $2$인 모듈러 형식이 아닙니다.
:::

## 확인 질문

:::check[노름의 제곱이 $8$인 $\mathfrak{L}(\mathrm{E}_8)$의 원소는 몇 개인가?]
$m = 4$이므로 $240\,\sigma_3(4) = 240(1 + 8 + 64) = 17520$개입니다. 이 가운데 $240$개는 $\Phi(\mathrm{E}_8)$의 원소의 두 배입니다.
:::

:::check[(2)의 증명에서 $F_n$의 세 항 가운데 하나를 빼면 모듈러 형식이 되지 않는 까닭은 무엇인가?]
$-1/z$로 바꿀 때 둘째 항은 셋째 항으로 가고, $z + 1$로 바꿀 때 첫째 항은 둘째 항으로 갑니다. 세 항이 하나의 묶음으로 움직이므로 하나를 빼면 나머지가 제자리로 돌아오지 않습니다. $\mathbf{\Theta}(z)^8$만 두면 $z + 1$에서 $\mathbf{\Theta}(z + 1)^8$로 바뀌고, 두 함수는 $\mathsf{r}$의 계수가 $16$과 $-16$으로 다릅니다.
:::
