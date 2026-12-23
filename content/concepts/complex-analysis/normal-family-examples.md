---
title: 정규족의 예
title_en: Examples of Normal Families
aliases: [정규족의 예와 반례, 실수부가 양수인 정칙함수의 족, examples of normal families, holomorphic functions with positive real part]
kind: proposition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "거듭제곱의 열은 단위원판에서 0 으로 가지만 반지름 2 인 원판에서는 수렴하는 부분수열이 없다. 절댓값이 한 상수 이하인 정칙함수 전체는 정규족이다. 영역 위에서 실수부가 양수이고 한 점의 값이 1 인 정칙함수 전체도 정규족이고, 그 원소로 된 열의 극한은 다시 그 원소이다. 0 이상인 실수 c 마다 exp(cz) 를 모은 함수족은 정의역이 실수부가 음수인 반평면에 들 때만 정규족이다."
requires: [montel-theorem, vitali-convergence-theorem, hurwitz-theorem, locally-bounded-family, locally-uniform-convergence, weierstrass-convergence-theorem, zero-derivative-on-a-region, complex-derivative, complex-derivative-rules, complex-triangle-inequality, modulus-of-complex-number, power-of-a-complex-number, geometric-sequence-limit, limit-laws-for-complex-sequences, convergence-of-complex-sequences, subsequence, derivative-of-complex-exponential, addition-law-of-complex-exponential, laws-of-exponential-function, archimedean-property, liouville-theorem, compact-subsets-of-complex-plane, complex-plane-as-metric-space, open-set-in-metric-space, complex-number, complex-field]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "6.2절 Montel's theorem, Theorem 6.2.2 뒤의 문단 (p.154), Exercise 6.2.8 (p.155), Exercise 6.2.9 (p.156); 6.1.1 소절의 첫 문단 (p.148); 2.3.1 소절 Exercise 2.3.1 (p.40); 7.1절 Remark 7.1.8 (pp.168–169); 7.2절 Poisson 핵의 성질의 증명 (p.172)"
    checked: original
    note: "(4)는 출처 Exercise 6.2.9 와 같은 함수족이다. 출처는 이 함수족이 정규족이 되는 가장 큰 영역을 묻고, 이 항목은 정규족이 되는 열린집합을 모두 적는다. (1)에서 |z| < 1 일 때와 |z| > 1 일 때의 zⁿ 의 움직임은 출처 Exercise 2.3.1 의 a), b)와 같은 내용이다. (3)의 증명에서 실수부가 양수인 f 를 (f − 1)/(f + 1) 로 바꾸어 유계로 만드는 것은 출처 Remark 7.1.8 이 Re f ≥ 0 인 함수에 대해 적은 것과 같은 식이다. 첫 예시의 함수 (1 + z)/(1 − z) 의 실수부는 출처 p.172 의 푸아송 핵의 적분 계산에도 나온다. 첫째 확인 질문이 말하는 볼차노–바이어슈트라스 정리와의 관계는, 출처가 6.1.1 소절의 첫 문단(p.148)과 Theorem 6.2.2 뒤의 문단(p.154)에서 두 정리를 견주는 것과 이어진다. Exercise 6.2.8 은 |f|² 의 적분이 1 보다 작은 정칙함수 전체가 정규족임을 보이는 문제로, (2)와 같이 유계의 조건으로 정한 함수족이다."
  - ref: qu-univalent-functions
    loc: "3.2절 Loewner's theory and Further Lemmas, Caratheodory class 와 Schwarz functions 의 정의, Definition 3.2.1 뒤의 글 (p.36), Theorem 3.2.2 뒤의 글 (p.37)"
    checked: original
    note: "출처는 단위 원판 위의 정칙함수로서 0 을 1 로 보내고 실수부가 양수인 것 전체를 Caratheodory class 라 한다. (3)의 𝒫 에서 G 가 단위 원판이고 p = 0 인 경우이다. 출처는 이 함수들이 0 을 0 으로 보내고 절댓값이 1 보다 작은 φ 에 대한 (1 + φ)/(1 − φ) 꼴과 같다는 것을 (1 + z)/(1 − z) 가 원판을 오른쪽 반평면으로 옮긴다는 것에서 얻는다. (3)의 증명의 g_n 이 그 φ 에 해당하고, 첫 예시의 함수가 φ(z) = z 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]]의 것이다. 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이며, 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. 정칙함수는 [[complex-derivative|복소 미분]], 함수족과 국소 유계는 [[locally-bounded-family|국소 유계인 함수족]], 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]], 정규족은 [[montel-theorem|몽텔 정리]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이다.

1. (거듭제곱의 열) $n$번째 함수가 $z$를 $z^n$으로 보내는 열을 $(f_n)$이라 하자.
   - (i) $G = B(0, 1)$이면 $\{f_n : n \in \mathbb{N}\}$은 정규족이고 $(f_n)$은 값이 $0$인 상수함수로 국소적으로 고르게 수렴한다.
   - (ii) $G = B(0, 2)$이면 $(f_n)$은 $B(0, 1)$의 모든 점에서 $0$으로 수렴하지만, 국소 유계가 아니고 국소적으로 고르게 수렴하는 부분수열을 갖지 않는다.
2. (유계인 함수 전체) $R$이 실수이면, $G$의 모든 $z$에서 $|f(z)| \le R$인 정칙함수 $f : G \to \mathbb{C}$ 전체의 집합은 정규족이다. 그 원소로 된 열이 국소적으로 고르게 수렴하면 극한도 이 집합의 원소이다.
3. (**실수부가 양수인 함수**) $G$가 영역이고 $p \in G$라 하자. $f(p) = 1$이고 $G$의 모든 $z$에서 $\operatorname{Re} f(z) > 0$인 정칙함수 $f : G \to \mathbb{C}$ 전체의 집합을 $\mathcal{P}$라 하자.
   - (i) $\mathcal{P}$는 정규족이다.
   - (ii) $\mathcal{P}$의 원소로 된 열이 국소적으로 고르게 수렴하면 극한도 $\mathcal{P}$의 원소이다.
   - (iii) 조건 $f(p) = 1$을 빼고 $G$의 모든 $z$에서 $\operatorname{Re} f(z) > 0$인 정칙함수 $f$를 모두 모으면 정규족이 아니다.
4. (지수함수의 족) $0$ 이상인 실수 $c$마다 $z$에서의 값이 $\exp(cz)$인 함수 $G \to \mathbb{C}$를 모은 함수족은, $G$의 모든 $z$에서 $\operatorname{Re} z < 0$일 때 그리고 그때에만 정규족이다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers those of the entry on the field of complex numbers, moduli those of the entry on the modulus, and powers those of the entry on powers of a complex number. Open balls $B(a, r)$ are those of the entry on the metric of the complex plane, open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$, and regions those of the entry on regions and functions with zero derivative. Holomorphic functions are those of the entry on the complex derivative, families of functions and local boundedness those of the entry on locally bounded families, locally uniform convergence that of the entry on locally uniform convergence, and normal families those of the entry on Montel's theorem.

Below, $G$ is an open set of $(\mathbb{C}, d)$.

1. (The sequence of powers) Let $(f_n)$ be the sequence whose $n$th function sends $z$ to $z^n$.
   - (i) If $G = B(0, 1)$, then $\{f_n : n \in \mathbb{N}\}$ is a normal family and $(f_n)$ converges locally uniformly to the constant function with value $0$.
   - (ii) If $G = B(0, 2)$, then $(f_n)$ converges to $0$ at every point of $B(0, 1)$, but it is not locally bounded and has no subsequence that converges locally uniformly.
2. (All bounded functions) If $R$ is a real number, then the set of all holomorphic functions $f : G \to \mathbb{C}$ with $|f(z)| \le R$ for all $z$ in $G$ is a normal family. If a sequence of its elements converges locally uniformly, then the limit is also an element of this set.
3. (**Functions with positive real part**) Let $G$ be a region and $p \in G$. Let $\mathcal{P}$ be the set of all holomorphic functions $f : G \to \mathbb{C}$ with $f(p) = 1$ and $\operatorname{Re} f(z) > 0$ for all $z$ in $G$.
   - (i) $\mathcal{P}$ is a normal family.
   - (ii) If a sequence of elements of $\mathcal{P}$ converges locally uniformly, then the limit is also an element of $\mathcal{P}$.
   - (iii) If the condition $f(p) = 1$ is dropped, the set of all holomorphic functions $f$ with $\operatorname{Re} f(z) > 0$ for all $z$ in $G$ is not a normal family.
4. (A family of exponentials) The family of the functions $G \to \mathbb{C}$ with value $\exp(cz)$ at $z$, one for each real $c \ge 0$, is a normal family if and only if $\operatorname{Re} z < 0$ for all $z$ in $G$.
:::

## 직관

정규족인지 보는 가장 쉬운 길은 국소 유계인지 보는 것입니다. (2)와, (4)에서 정규족이 되는 쪽이 그렇습니다. 정규족이 아님을 보이는 쉬운 길은, 어떤 점에서 모든 부분수열의 값이 유계가 아닌 열을 하나 찾는 것입니다. 국소적으로 고르게 수렴하면 점마다 값이 수렴해야 하기 때문입니다. (1)의 (ii), (3)의 (iii), (4)의 다른 쪽이 그렇습니다.

같은 식의 함수라도 어디에서 보느냐에 따라 달라집니다. $z^n$은 단위원판에서는 $0$으로 가고, 더 큰 원판에서는 단위원 밖의 점에서 끝없이 커집니다. (1)의 (ii)는 $B(0, 1)$이라는 큰 집합의 모든 점에서 수렴하는데도 $B(0, 2)$에서는 수렴하지 않는 열이므로, [[vitali-convergence-theorem|비탈리의 수렴 정리]]에서 국소 유계라는 가정을 뺄 수 없다는 것도 보여 줍니다.

(3)의 함수들은 값이 반평면에 들기만 하므로 절댓값이 한 상수로 눌려 있지 않습니다. 그러나 반평면은 $w$를 $(w - 1)/(w + 1)$로 보내는 식으로 단위원판 안으로 옮길 수 있습니다. 옮긴 함수들은 절댓값이 $1$보다 작으므로 (2)를 쓸 수 있습니다. 되돌아올 때 문제가 되는 것은 옮긴 함수의 극한이 $1$이라는 값을 가질 때인데, $p$에서 값이 $0$이라는 조건이 이것을 막습니다.

## 증명

"족 (n)"은 [[locally-bounded-family|국소 유계인 함수족]], "국소 (n)"은 [[locally-uniform-convergence|국소적으로 고른 수렴]], "몽텔 (n)"은 [[montel-theorem|몽텔 정리]], "후르비츠 (n)"은 [[hurwitz-theorem|정칙함수열의 후르비츠 정리]]의 번호입니다.

:::idea
(3)의 (i)은 $g_n = (f_n - 1)/(f_n + 1)$로 옮겨 (2)로 부분수열의 극한 $g$를 얻고, $g(p) = 0$과 후르비츠 (4)로 $|g| < 1$임을 보인 뒤 $f_n = (1 + g_n)/(1 - g_n)$으로 되돌린다.
:::

:::hint
$\operatorname{Re} w > 0$이면 $w$는 $-1$보다 $1$에 더 가깝습니다. $|w + 1|^2 - |w - 1|^2$을 계산해 보세요.
:::

:::proof
**1의 증명.** $f_n$은 정칙함수이다([[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (i)). $G = B(0, 1)$이면 국소 (5)에 의해 $(f_n)$은 값이 $0$인 상수함수로 국소적으로 고르게 수렴한다. 족 (4)에 의해 $(f_n)$은 국소 유계이고, 몽텔 (2)의 (ii)에 의해 $\{f_n : n \in \mathbb{N}\}$은 정규족이다.

$G = B(0, 2)$라 하자. $B(0, 1)$의 점 $z$에서 $|z^n| = |z|^n$은 $0$으로 수렴한다([[geometric-sequence-limit|등비수열의 극한]]의 (1)). $b = 3/2$로 두면 $b \in G$이고, $(n_k)$가 첨자열이면 $n_k \ge k$이므로([[subsequence|부분수열]]의 (1)) $|f_{n_k}(b)| = (3/2)^{n_k} \ge (3/2)^k$이다. [[geometric-sequence-limit|등비수열의 극한]]의 (3)에 의해 $(3/2)^k$의 수열은 유계가 아니므로 $(f_{n_k}(b))$는 유계가 아니고, [[convergence-of-complex-sequences|복소수열의 수렴]]의 (4)에 의해 수렴하지 않는다. 국소 (1)에 의해 국소적으로 고르게 수렴하는 열은 점별 수렴하므로, 국소적으로 고르게 수렴하는 부분수열은 없다. 몽텔 (1)의 (i)에 의해 $(f_n)$은 국소 유계가 아니다.

**2의 증명.** 이 집합을 $\mathcal{B}$라 하자. $G$의 점 $a$마다 $B(a, r) \subseteq G$인 $r > 0$이 있고 $\mathcal{B}$의 모든 $f$와 $B(a, r)$의 모든 $z$에서 $|f(z)| \le R$이므로 $\mathcal{B}$는 국소 유계이고, 몽텔 (1)의 (ii)에 의해 정규족이다. $\mathcal{B}$의 원소로 된 열 $(f_n)$이 $f$로 국소적으로 고르게 수렴하면 [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (1)에 의해 $f$는 정칙함수이다. 국소 (1)에 의해 점마다 $(f_n(z))$가 $f(z)$로 수렴하므로 [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (4)에 의해 $|f(z)|$는 $|f_n(z)| \le R$의 극한이고 $|f(z)| \le R$이다.

**3의 (ii)의 증명.** $\mathcal{P}$의 원소로 된 열 $(f_n)$이 $f$로 국소적으로 고르게 수렴한다고 하자. 바이어슈트라스 정리의 (1)에 의해 $f$는 정칙함수이고, 국소 (1)에 의해 $f(p) = \lim_{n \to \infty} f_n(p) = 1$이다. $H = \{w \in \mathbb{C} : \operatorname{Re} w > 0\}$으로 두면 후르비츠 (4)에 의해 $f$의 모든 값이 $H$에 들거나 $f$는 상수이다. $f$가 상수이면 그 값은 $f(p) = 1$이고 $1 \in H$이다. 어느 쪽이든 $f \in \mathcal{P}$이다.

**3의 (i)의 증명.** $(f_n)$의 모든 항이 $\mathcal{P}$의 원소라 하자.

(가) *단위원판으로 옮기기.* $w$가 복소수이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)에 의해
$$
|w + 1|^2 - |w - 1|^2 = 4 \operatorname{Re} w
$$
이다. 따라서 $\operatorname{Re} w > 0$이면 $|w - 1| < |w + 1|$이고, 특히 $w + 1 \ne 0$이다. $G$에서
$$
g_n = \frac{f_n - 1}{f_n + 1}
$$
로 두면 [[complex-derivative-rules|복소 미분의 법칙]]의 (1)과 (3)의 (iv)에 의해 $g_n$은 정칙함수이고, $G$의 모든 $z$에서 $|g_n(z)| < 1$이며 $g_n(p) = 0$이다. 또 $1 - g_n = 2/(f_n + 1)$이고 $1 + g_n = 2f_n/(f_n + 1)$이므로 $1 - g_n$은 $0$을 값으로 갖지 않고
$$
f_n = \frac{1 + g_n}{1 - g_n}
$$
이다.

(나) *극한의 값.* (2)를 $R = 1$로 쓰면, 첨자열 $(n_k)$가 있어 $(g_{n_k})$가 어떤 정칙함수 $g : G \to \mathbb{C}$로 국소적으로 고르게 수렴한다. $g(p) = \lim_{k \to \infty} g_{n_k}(p) = 0$이다. $H = B(0, 1)$로 후르비츠 (4)를 쓰면 $g$의 모든 값이 $B(0, 1)$에 들거나 $g$는 상수이고, 상수이면 그 값은 $g(p) = 0$이다. 어느 쪽이든 $G$의 모든 $z$에서 $|g(z)| < 1$이다. 따라서 $f = (1 + g)/(1 - g)$로 정한 $f : G \to \mathbb{C}$는 정칙함수이다.

(다) *되돌리기.* $(f_{n_k})$가 $f$로 국소적으로 고르게 수렴함을 보인다. $a \in G$라 하고 $s = (1 + |g(a)|)/2$로 두자. $|g(a)| < s < 1$이다. $g$는 $a$에서 연속이고 $(g_{n_k})$는 $a$ 둘레의 어떤 열린 공 위에서 $g$로 고르게 수렴하므로, 반지름을 줄여 $B(a, r) \subseteq G$이고 $B(a, r)$에서 $|g| < s$이며 $(g_{n_k})$가 $B(a, r)$ 위에서 $g$로 고르게 수렴하는 $r > 0$을 잡을 수 있다. $t = (1 + s)/2$로 두면 $s < t < 1$이고, 어떤 자연수 $K$부터 모든 $k$와 $B(a, r)$의 모든 $z$에서 $|g_{n_k}(z) - g(z)| < t - s$, 따라서 $|g_{n_k}(z)| < t$이다. 그런 $k$와 $z$에서 $|1 - g_{n_k}(z)| \ge 1 - t$이고 $|1 - g(z)| \ge 1 - t$이므로
$$
\begin{aligned}
&|f_{n_k}(z) - f(z)| \\
&\quad = \frac{2\,|g_{n_k}(z) - g(z)|}{|1 - g_{n_k}(z)|\,|1 - g(z)|} \\
&\quad \le \frac{2}{(1 - t)^2}\,|g_{n_k}(z) - g(z)|
\end{aligned}
$$
이다. 첫 등식은 복소수 $u \ne 1$, $v \ne 1$에서
$$
\begin{aligned}
&\frac{1 + u}{1 - u} - \frac{1 + v}{1 - v} \\
&\quad = \frac{2(u - v)}{(1 - u)(1 - v)}
\end{aligned}
$$
이기 때문이다. $(g_{n_k})$가 $B(a, r)$ 위에서 $g$로 고르게 수렴하므로 $(f_{n_k})$는 $B(a, r)$ 위에서 $f$로 고르게 수렴한다. $a$는 $G$의 아무 점이었다.

**3의 (iii)의 증명.** 값이 $n$인 상수함수를 $h_n$이라 하면 $\operatorname{Re} h_n(z) = n > 0$이다. 첨자열 $(n_k)$에 대하여 $h_{n_k}(p) = n_k \ge k$이므로 $(h_{n_k}(p))$는 유계가 아니고 수렴하지 않는다. 따라서 $(h_n)$은 국소적으로 고르게 수렴하는 부분수열을 갖지 않는다.

**4의 증명.** $z$에서의 값이 $\exp(cz)$인 함수는 정칙함수이고([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)), [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $|\exp(cz)| = \exp(c \operatorname{Re} z)$이다.

$G$의 모든 $z$에서 $\operatorname{Re} z < 0$이라 하자. $c \ge 0$이면 $c \operatorname{Re} z \le 0$이므로 $|\exp(cz)| \le 1$이다. 따라서 이 함수족은 (2)의 $R = 1$인 집합의 부분집합이고 족 (5)의 (i)과 몽텔 (1)의 (ii)에 의해 정규족이다.

$\operatorname{Re} a \ge 0$인 $a \in G$가 있다고 하자. $G$가 열린집합이므로 $B(a, r) \subseteq G$인 $r > 0$이 있고, $b = a + r/2$는 $G$의 점이며 $\operatorname{Re} b > 0$이다. 함수족의 원소 가운데 $c = n$인 것을 $n$번째 항으로 하는 열을 보자. 첨자열 $(n_k)$에 대하여 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해
$$
\begin{aligned}
|\exp(n_k b)| &= \exp(n_k \operatorname{Re} b) \\
&\ge 1 + n_k \operatorname{Re} b \\
&\ge k \operatorname{Re} b
\end{aligned}
$$
이다. [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 이 수열은 유계가 아니므로 $b$에서 수렴하지 않는다. 따라서 이 열은 국소적으로 고르게 수렴하는 부분수열을 갖지 않고, 함수족은 정규족이 아니다.
:::

## 예시와 반례

:::example[$\mathcal{P}$의 함수들의 절댓값]
$G = B(0, 1)$, $p = 0$에서 $f(z) = (1 + z)/(1 - z)$는 $\mathcal{P}$의 원소입니다. $f(0) = 1$이고, $|z| < 1$이면
$$
\operatorname{Re} \frac{1 + z}{1 - z} = \frac{1 - |z|^2}{|1 - z|^2} > 0
$$
이기 때문입니다. $0 < x < 1$인 실수 $x$에서 $f(x) = (1 + x)/(1 - x)$는 $x$가 $1$에 가까우면 얼마든지 커집니다. 그래서 $\mathcal{P}$의 모든 함수를 $G$ 전체에서 한꺼번에 누르는 상수는 없고, $\mathcal{P}$는 (2)의 어떤 집합의 부분집합도 아닙니다. 그래도 $\mathcal{P}$는 정규족입니다.
:::

:::counterexample[한 점에서만 유계인 열]
$G = \mathbb{C}$에서 $f_n(z) = nz$로 정합시다. $0$에서는 모든 값이 $0$입니다. 그러나 첨자열 $(n_k)$에 대하여 $|f_{n_k}(1)| = n_k \ge k$이므로 어떤 부분수열도 $1$에서 수렴하지 않고, $\{f_n : n \in \mathbb{N}\}$은 정규족이 아닙니다. (3)에서는 한 점 $p$에서의 값을 정해 두는 것으로 충분했지만, 그것은 모든 함수의 실수부가 양수라는 조건이 함께 있었기 때문입니다.
:::

## 확인 질문

:::check[$G = \mathbb{C}$이면 (2)는 무엇을 말하는가?]
$|f(z)| \le R$인 정함수는 [[liouville-theorem|리우빌 정리]]의 (1)에 의해 상수함수입니다. 그래서 (2)의 집합은 $|c| \le R$인 복소수 $c$를 값으로 하는 상수함수 전체이고, (2)는 $|c_n| \le R$인 복소수열에 수렴하는 부분수열이 있고 그 극한의 절댓값도 $R$ 이하라는 말이 됩니다. 이것은 복소수열의 볼차노–바이어슈트라스 정리([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (5))입니다.
:::

:::check[$\mathcal{P}$의 정의에서 $f(p) = 1$을 $|f(p)| \le 1$로 바꾸면 (3)의 (i)과 (ii)는 어떻게 되는가?]
정규족이라는 것은 그대로이지만 극한이 함수족을 벗어날 수 있습니다. 값이 $1/n$인 상수함수는 새 조건을 만족하고, 그 극한인 영함수는 실수부가 양수가 아닙니다.

정규족인 까닭은 다음과 같습니다. (가)와 같이 $g_n$을 정하고 $(g_{n_k})$의 극한 $g$를 잡습니다. $w = f_n(p)$에서 $\operatorname{Re} g_n(p) = (|w|^2 - 1)/|w + 1|^2 \le 0$이므로 $\operatorname{Re} g(p) \le 0$입니다. $g$의 모든 값이 $B(0, 1)$에 들면 (다)를 그대로 씁니다. 그렇지 않으면 후르비츠 (4)에 의해 $g$는 상수이고 그 값 $c$는 $\operatorname{Re} c \le 0$을 만족하므로 $|1 - c| \ge 1$입니다. 점마다 둘레의 어떤 원판에서 큰 $k$이면 $|g_{n_k}(z) - c| \le 1/2$이고 $|1 - g_{n_k}(z)| \ge 1/2$이므로, (다)의 등식에서 $|f_{n_k}(z) - f(z)| \le 4\,|g_{n_k}(z) - c|$를 얻습니다. 여기서 $f$는 값이 $(1 + c)/(1 - c)$인 상수함수입니다.
:::
