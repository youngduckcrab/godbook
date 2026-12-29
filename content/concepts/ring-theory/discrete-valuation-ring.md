---
title: 이산 값매김환
title_en: Discrete Valuation Rings
aliases: [이산 값매김, 균등화원, 이산 부치환, DVR, discrete valuation, discrete valuation ring, uniformizer]
kind: definition
field: ring-theory
msc: ["13F30", "13A18"]
level: undergrad
summary: 원소 하나를 골라 0 이 아닌 모든 원소를 가역원과 그 원소의 거듭제곱의 곱으로 쓸 수 있는, 체가 아닌 정역을 이산 값매김환이라 한다. 거듭제곱의 지수가 분수체 위의 이산 값매김이 되고, 아이디얼은 그 지수로 한 줄로 늘어선다.
requires: [field, subring, integral-domain, ideal, field-of-fractions, group-homomorphism, maximal-and-prime-ideals, product-of-finitely-many-ideals, divisibility-in-integral-domains, factorization-into-irreducibles, uniqueness-when-irreducibles-are-prime, unique-factorization-domain, principal-ideal-domain, euclidean-domain, maximal-condition-on-submodules, ring-of-fractions, local-ring, krull-dimension]
sources:
  - ref: stacks-project-algebra
    loc: "절 Valuation rings, Lemma 00IB, algebra.tex:11807–11827; Definition 00IE, algebra.tex:11993–12005; Lemma 00IG, algebra.tex:12049–12080; Lemma 00II, algebra.tex:12103–12132; 절 Applications of dimension theory, algebra.tex:14774–14777; 절 Around Krull-Akizuki, Lemma 00PD 의 끝 문장, algebra.tex:29121–29135; Definition 09DZ 와 그 뒤의 글, algebra.tex:29178–29186"
    checked: original
    note: "출처는 값매김환을 먼저 정하고, 그 값의 군이 ℤ 와 동형인 것을 이산 값매김환이라 한다. 이 항목은 출처의 Lemma 00PD 의 끝 문장, 곧 0 이 아닌 원소가 가역원과 π 의 거듭제곱의 곱이라는 것을 정의로 삼았고, (2)와 (3)에서 ℤ 로 가는 값매김으로 정한 것과 같음을 보인다. 값매김환은 정하지 않는다. (3)은 Lemma 00IG 에서 값의 군을 ℤ 로 둔 경우이고(출처는 증명을 생략한다), 끝 문장의 z ∈ D_v 이거나 z⁻¹ ∈ D_v 라는 것은 Lemma 00IB 에 해당한다. (4)의 (i)과 주 아이디얼 정역이라는 것은 Lemma 00II 의 증명의 앞부분과 같다. 균등화원은 출처의 uniformizer 이다. 출처는 극대 아이디얼을 생성하는 원소로 정하고, 두 균등화원이 서로 연관원이라고 적는다((1)의 끝 문장). 예시 'p진 정수환'의 대상은 출처가 소 아이디얼이 유한 개이고 차원이 1 인 뇌터 환의 예로 드는 것과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 차원을 말하던 설명을 높이의 말로 고치고 반례를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$D$가 [[integral-domain|정역]]이고 $K = \operatorname{Frac} D$가 [[field-of-fractions|분수체]]라 하자. 분수체의 (5)의 단사 준동형으로 $D$를 $K$의 [[subring|부분환]]으로 보고, $K$의 원소를 $\frac{a}{b}$($a, b \in D$, $b \ne 0$)로 쓴다. $D^{\times}$는 [[field|가역원]] 전체이고, 체 $K$에서 $K^{\times} = K - \{0\}$은 곱셈군이다.

**이산 값매김환.** $D$가 **이산 값매김환**(discrete valuation ring)인 것은 정확히, $0$도 가역원도 아닌 $\pi \in D$가 있어 $0$이 아닌 모든 $a \in D$가 어떤 가역원 $u$와 정수 $n \ge 0$으로 $a = u\pi^n$으로 쓰일 때이다. 이런 $\pi$를 $D$의 **균등화원**(uniformizer)이라 한다. 정의에 의해 이산 값매김환은 체가 아니다.

**이산 값매김.** $L$이 체라 하자. 전사인 [[group-homomorphism|군 준동형]] $v : L^{\times} \to \mathbb{Z}$가 $z + w \ne 0$인 모든 $z, w \in L^{\times}$에서
$$
v(z + w) \ge \min\{v(z), v(w)\}
$$
이면 $v$를 $L$의 **이산 값매김**(discrete valuation)이라 한다. $v(0)$은 정하지 않는다.

다음이 성립한다.

1. (지수는 하나) $D$가 이산 값매김환이고 $\pi$가 균등화원이라 하자. $a \in D$, $a \ne 0$이면 $a = u\pi^n$인 $u \in D^{\times}$와 $n \ge 0$은 하나씩이고, $n$은 균등화원을 어떻게 잡아도 같다. $D$의 균등화원은 정확히 $\pi$의 [[divisibility-in-integral-domains|연관원]]이다.
2. (값매김) $D$가 이산 값매김환이면, $K$의 이산 값매김 $v$로서
   $$
   \begin{aligned}
   D &= \{0\} \\
   &\quad \cup \{z \in K^{\times} : v(z) \ge 0\}, \\
   D^{\times} &= \{z \in K^{\times} : v(z) = 0\}
   \end{aligned}
   $$
   인 것이 정확히 하나 있다. $a = u\pi^n$이면 $v(a) = n$이고, $a, b \in D$가 $0$이 아니면 $v(\frac{a}{b}) = v(a) - v(b)$이다. $D$의 균등화원은 정확히 $v(z) = 1$인 $z \in K^{\times}$이다. $v$를 $D$의 **값매김**이라 한다.
3. (값매김에서 환으로) $v$가 체 $L$의 이산 값매김이면
   $$
   D_v = \{0\} \cup \{z \in L^{\times} : v(z) \ge 0\}
   $$
   은 $1$을 원소로 갖는 $L$의 부분환이고 이산 값매김환이다. $L$의 모든 원소는 $ab^{-1}$($a, b \in D_v$, $b \ne 0$)이고, 모든 $z \in L^{\times}$에서 $z \in D_v$이거나 $z^{-1} \in D_v$이다.
4. (아이디얼) $D$가 이산 값매김환이고 $\pi$가 균등화원, $v$가 그 값매김이며 $\mathfrak{m} = \pi D$라 하자.
   - (i) $\{0\}$이 아닌 $D$의 [[ideal|아이디얼]]은 정확히 $n \ge 0$인 정수에 대한 $\pi^nD = \mathfrak{m}^n = \{0\} \cup \{z \in K^{\times} : v(z) \ge n\}$이고, 이것들은 서로 다르다. $\{0\}$이 아닌 아이디얼 $I$에서 이 $n$은 $I$의 $0$이 아닌 원소의 $v$의 값 가운데 가장 작은 것이다.
   - (ii) $D$는 [[principal-ideal-domain|주 아이디얼 정역]]이고, $v$를 제한한 함수는 $D$의 [[euclidean-domain|유클리드 함수]]이다. 따라서 $D$는 [[maximal-condition-on-submodules|극대 조건]]을 갖는다.
   - (iii) $(D, \mathfrak{m})$은 [[local-ring|국소환]]이고, $D$의 [[maximal-and-prime-ideals|소 아이디얼]]은 $\{0\}$과 $\mathfrak{m}$ 둘뿐이며, $\operatorname{kdim} D = 1$이다([[krull-dimension|소 아이디얼의 사슬과 크룰 차원]]).
5. (유일 인수분해 정역에서) $B$가 [[unique-factorization-domain|유일 인수분해 정역]]이고 $p$가 그 기약원이며 $P = pB$라 하자. $P$는 소 아이디얼이고, [[ring-of-fractions|분수환]] $B_P$는 $\frac{p}{1}$을 균등화원으로 갖는 이산 값매김환이다. $0$이 아닌 $a \in B$는 $a = p^nb$, $p \nmid b$인 $n \ge 0$과 $b \in B$로 쓰이고, $v$가 $B_P$의 값매김이면 $v(\frac{a}{1}) = n$이다.
:::

:::english
Let $D$ be an integral domain and let $K = \operatorname{Frac} D$ be its field of fractions. Through the injective homomorphism of (5) of fields of fractions, $D$ is regarded as a subring of $K$, and the elements of $K$ are written $\frac{a}{b}$ ($a, b \in D$, $b \ne 0$). $D^{\times}$ is the set of units, and for the field $K$, $K^{\times} = K - \{0\}$ is the multiplicative group.

**Discrete valuation rings.** $D$ is a **discrete valuation ring** exactly when there is $\pi \in D$, neither $0$ nor a unit, such that every nonzero $a \in D$ can be written $a = u\pi^n$ with a unit $u$ and an integer $n \ge 0$. Such a $\pi$ is called a **uniformizer** of $D$. By definition a discrete valuation ring is not a field.

**Discrete valuations.** Let $L$ be a field. A surjective group homomorphism $v : L^{\times} \to \mathbb{Z}$ with
$$
v(z + w) \ge \min\{v(z), v(w)\}
$$
for all $z, w \in L^{\times}$ with $z + w \ne 0$ is called a **discrete valuation** on $L$. We leave $v(0)$ undefined.

The following hold.

1. (Only one exponent) Let $D$ be a discrete valuation ring with uniformizer $\pi$. If $a \in D$ and $a \ne 0$, the $u \in D^{\times}$ and $n \ge 0$ with $a = u\pi^n$ are unique, and $n$ is the same for every choice of uniformizer. The uniformizers of $D$ are exactly the associates of $\pi$.
2. (Valuation) If $D$ is a discrete valuation ring, there is exactly one discrete valuation $v$ on $K$ with
   $$
   \begin{aligned}
   D &= \{0\} \\
   &\quad \cup \{z \in K^{\times} : v(z) \ge 0\}, \\
   D^{\times} &= \{z \in K^{\times} : v(z) = 0\}.
   \end{aligned}
   $$
   If $a = u\pi^n$ then $v(a) = n$, and if $a, b \in D$ are nonzero then $v(\frac{a}{b}) = v(a) - v(b)$. The uniformizers of $D$ are exactly the $z \in K^{\times}$ with $v(z) = 1$. We call $v$ the **valuation** of $D$.
3. (From valuations to rings) If $v$ is a discrete valuation on a field $L$, then
   $$
   D_v = \{0\} \cup \{z \in L^{\times} : v(z) \ge 0\}
   $$
   is a subring of $L$ containing $1$ and is a discrete valuation ring. Every element of $L$ is $ab^{-1}$ with $a, b \in D_v$, $b \ne 0$, and for every $z \in L^{\times}$ we have $z \in D_v$ or $z^{-1} \in D_v$.
4. (Ideals) Let $D$ be a discrete valuation ring with uniformizer $\pi$ and valuation $v$, and let $\mathfrak{m} = \pi D$.
   - (i) The ideals of $D$ other than $\{0\}$ are exactly $\pi^nD = \mathfrak{m}^n = \{0\} \cup \{z \in K^{\times} : v(z) \ge n\}$ for integers $n \ge 0$, and these are distinct. For an ideal $I$ other than $\{0\}$, this $n$ is the smallest value of $v$ on the nonzero elements of $I$.
   - (ii) $D$ is a principal ideal domain, and the restriction of $v$ is a Euclidean function on $D$. Hence $D$ satisfies the maximal condition.
   - (iii) $(D, \mathfrak{m})$ is a local ring, the only prime ideals of $D$ are $\{0\}$ and $\mathfrak{m}$, and $\operatorname{kdim} D = 1$.
5. (In unique factorization domains) Let $B$ be a unique factorization domain, $p$ an irreducible element of $B$, and $P = pB$. Then $P$ is a prime ideal, and the ring of fractions $B_P$ is a discrete valuation ring with uniformizer $\frac{p}{1}$. Every nonzero $a \in B$ can be written $a = p^nb$ with $n \ge 0$, $b \in B$, $p \nmid b$, and if $v$ is the valuation of $B_P$ then $v(\frac{a}{1}) = n$.
:::

## 직관

정수 하나를 놓고 소수 $2$만 바라본다고 합시다. $12 = 3 \cdot 2^2$에서 중요한 것은 지수 $2$이고 나머지 $3$은 눈에 띄지 않습니다. $2$로 나누어지지 않는 수를 모두 가역원으로 만들면 이 시선이 그대로 환이 됩니다. 이산 값매김환은 기약원이 가역원 차이를 빼면 하나뿐인 환입니다.

이 환의 원소는 가역원을 빼면 $1, \pi, \pi^2, \dots$로 한 줄로 늘어섭니다. 아이디얼도 한 줄로 늘어섭니다. 값매김 $v$는 그 줄에서의 자리를 읽는 함수이고, 분수체에서는 음의 정수까지 값으로 갖습니다.

함수의 말로는 $v$가 영점의 차수입니다. $k[X]$를 $(X)$에서 분수환으로 만들면 $v(f)$는 $f$가 $0$에서 몇 겹의 영점을 갖는지이고, 음의 값은 극의 차수입니다. 두 함수의 합의 영점의 차수가 작은 쪽보다 작아지지 않는다는 것이 $v(z + w) \ge \min\{v(z), v(w)\}$입니다.

:::remark[(1)–(5)의 증명]
**1.** $u\pi^n = u'\pi^{m}$이고 $u, u' \in D^{\times}$, $n < m$이라 하자. 정역에서 $\pi^n$을 소거하면 $u = u'\pi^{m-n}$이므로 $\pi$가 가역원이 되어 모순이다. 따라서 $n = m$이고, 다시 소거하면 $u = u'$이다. $\pi'$도 균등화원이라 하자. $\pi' = u\pi^n$, $\pi = u'\pi'^m$인 가역원 $u$, $u'$과 정수 $n, m \ge 0$이 있고, $\pi$와 $\pi'$이 가역원이 아니므로 $n, m \ge 1$이다. $\pi = u'u^m\pi^{nm}$이므로 앞에서 보인 것에 의해 $nm = 1$이고 $n = 1$이다. 곧 $\pi'$은 $\pi$의 연관원이다. 거꾸로 $\pi' = u\pi$이고 $u \in D^{\times}$이면 $\pi'$은 $0$도 가역원도 아니고, $w\pi^n = (wu^{-n})\pi'^n$이므로 $\pi'$은 균등화원이며 지수가 같다.

**2.** $0$이 아닌 $a \in D$에서 (1)의 $n$을 $v(a)$라 하자. $a = u\pi^n$, $b = u'\pi^m$이면 $ab = uu'\pi^{n+m}$이므로 $v(ab) = v(a) + v(b)$이다. $\frac{a}{b} = \frac{a'}{b'}$이면 $ab' = a'b$이므로 $v(a) - v(b) = v(a') - v(b')$이다. 따라서 $v(\frac{a}{b}) = v(a) - v(b)$로 함수 $v : K^{\times} \to \mathbb{Z}$가 정해지고, 군 준동형이며, $v(\pi) = 1$이므로 전사이다. $z \in K^{\times}$이면 $z = u\pi^{v(z)}$인 $u \in D^{\times}$가 있다. 따라서 $v(z) \ge 0$이면 $z \in D$이고, $v(z) = 0$이면 $z \in D^{\times}$이다. 거꾸로 $z \in D$이면 $v(z) \ge 0$이고, $z \in D^{\times}$이면 $z = z\pi^0$이므로 $v(z) = 0$이다. $z = u\pi^m$, $w = u'\pi^n$이고 $m \le n$, $z + w \ne 0$이면 $z + w = \pi^m(u + u'\pi^{n-m})$이고 괄호 안은 $0$이 아닌 $D$의 원소이므로 $v(z + w) \ge m$이다. $v(z) = 1$인 것은 $z = u\pi$인 것이므로 (1)에 의해 균등화원인 것과 같다.

(하나뿐이다) $v'$도 조건을 만족하는 이산 값매김이라 하자. $v'$은 $D^{\times}$에서 $0$이고, $z = u\pi^{v(z)}$에서 $v'(z) = v(z)v'(\pi)$이다. $v'$이 전사이므로 $v'(\pi)$는 $1$이나 $-1$이고, $\pi \in D$이므로 $v'(\pi) \ge 0$이다. 따라서 $v'(\pi) = 1$이고 $v' = v$이다.

**3.** $v(1) = 0$이고 $2v(-1) = v(1) = 0$이므로 $v(-1) = 0$이고 $v(-z) = v(z)$이다. 따라서 $D_v$는 차와 곱에 닫혀 있고 $1$을 원소로 갖는 부분환이며, 체의 부분환이므로 정역이다. $z \in L^{\times}$에서 $v(z^{-1}) = -v(z)$이므로 $z$와 $z^{-1}$ 가운데 하나는 $D_v$에 속하고, $D_v^{\times} = \{z : v(z) = 0\}$이다. 앞의 사실에서 $L$의 원소는 $D_v$의 원소이거나 $0$이 아닌 $D_v$의 원소의 역원이다. $v$가 전사이므로 $v(\pi) = 1$인 $\pi$가 있고, $\pi$는 $D_v$의 $0$도 가역원도 아닌 원소이다. $a \in D_v$, $a \ne 0$이고 $n = v(a)$이면 $v(a\pi^{-n}) = 0$이므로 $a = (a\pi^{-n})\pi^n$이 정의의 꼴이다.

**4.** (i) $\pi^nD$가 $0$과 $v(z) \ge n$인 $z$ 전체인 것은 $v(z\pi^{-n}) = v(z) - n$과 (2)에서 나온다. $v$가 전사이므로 이것들은 서로 다르다. $I$가 $\{0\}$이 아닌 아이디얼이고 $n$이 $I$의 $0$이 아닌 원소의 $v$의 값 가운데 가장 작은 것이라 하자. $I \subseteq \pi^nD$이고, $v(a) = n$인 $a = u\pi^n \in I$에서 $\pi^n = u^{-1}a \in I$이므로 $I = \pi^nD$이다. $\pi^nD = \mathfrak{m}^n$은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (8)의 (iv)이다.

(ii) $\{0\} = 0D$이므로 (i)에 의해 $D$는 주 아이디얼 정역이다. $a, b \in D$가 $0$이 아니면 $v(a) \le v(a) + v(b) = v(ab)$이다. $b \ne 0$이라 하자. $a = 0$이거나 $v(a) \ge v(b)$이면 $\frac{a}{b} \in D$이므로 $a = b \cdot \frac{a}{b} + 0$이고, $v(a) < v(b)$이면 $a = b \cdot 0 + a$이다. 따라서 $v$를 $D - \{0\}$에 제한한 것은 유클리드 함수이다. 극대 조건은 극대 조건을 갖는 가군과 환의 (3)의 (ii)이다.

(iii) 가역원이 아닌 원소 전체는 $0$과 $v(z) \ge 1$인 $z$ 전체, 곧 아이디얼 $\mathfrak{m}$이므로 $D$는 국소환이다. 국소환과 소 아이디얼에서의 분수환의 (2)에 의해 $\mathfrak{m}$은 극대 아이디얼이다. $n = 0$이면 $\pi^nD = D$이고, $n \ge 2$이면 $\pi \cdot \pi^{n-1} \in \pi^nD$이지만 두 인수는 $\pi^nD$에 속하지 않으므로 $\pi^nD$는 소 아이디얼이 아니다. $D$는 체가 아닌 주 아이디얼 정역이므로 크룰 차원의 (2)의 (iii)에 의해 $\operatorname{kdim} D = 1$이다.

**5.** [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 $p$는 소원이고, 정역의 나누어떨어짐과 기약원의 (7)에 의해 $P$는 소 아이디얼이다. $a \in B$, $a \ne 0$이라 하자. $a$가 가역원이면 $n = 0$, $b = a$로 둔다. 그렇지 않으면 $a$의 [[factorization-into-irreducibles|기약원 분해]]에서 $p$의 연관원인 인수를 모아 $a = p^nb$로 쓴다. 여기서 $b$는 가역원과, $p$의 연관원이 아닌 기약원들의 곱이다. $p \mid b$이면 $p$가 소원이므로 $p$는 가역원을 나누거나 그 기약원 가운데 하나를 나눈다. 앞의 것은 $p$가 가역원이 되어 불가능하고, 뒤의 것은 그 기약원이 $p$의 연관원이 되어 불가능하다. 따라서 $p \nmid b$이다.

$B_P$는 정역이다(분수환의 (6)). 국소환과 소 아이디얼에서의 분수환의 (4)에 의해 $\frac{p}{1}$은 가역원이 아니고, $p \ne 0$이므로 $0$도 아니다. $B_P$의 $0$이 아닌 원소는 $a \ne 0$, $s \notin P$인 $\frac{a}{s}$이고, 앞에서처럼 $a = p^nb$로 쓰면
$$
\frac{a}{s} = \frac{b}{s} \cdot \Bigl(\frac{p}{1}\Bigr)^n
$$
이다. $b \notin P$이므로 $\frac{b}{s}$는 가역원이다. $s = 1$로 두면 $v(\frac{a}{1}) = n$이다.
:::

## 예시와 반례

:::example[분모가 홀수인 유리수]
$B = \mathbb{Z}$, $p = 2$이면 $B_P$는 분모를 홀수로 잡을 수 있는 유리수 전체입니다. $\frac{12}{5} = \frac{3}{5} \cdot 2^2$이므로 $v(\frac{12}{5}) = 2$이고, $\frac{3}{8}$은 이 환에 속하지 않으며 $v(\frac{3}{8}) = -3$입니다. $v(2 + 6) = v(8) = 3$이고 $v(2) = v(6) = 1$이므로 합의 값매김은 두 값의 최솟값보다 클 수 있습니다.
:::

:::example[0 에서 정의된 유리함수]
$k$가 체이고 $B = k[X]$, $p = X$이면 $B_P$는 분모가 $0$에서 $0$이 되지 않는 유리식 전체입니다. $v\bigl(\frac{X^3 - X^2}{X + 1}\bigr) = 2$입니다. $X^3 - X^2 = X^2(X - 1)$이기 때문입니다. $X$ 대신 $X + X^2$을 써도 균등화원입니다. $1 + X$가 이 환의 가역원입니다.
:::

:::example[p진 정수환]
$p$가 소수이면 [[p-adic-integers|p진 정수환]] $\widehat{\mathbb{Z}}_p$는 이산 값매김환입니다. $0$이 아닌 $p$진 정수는 가역원과 $p$의 거듭제곱의 곱으로 쓰입니다. 앞의 두 예와 견주면 분모가 $p$로 나누어지지 않는 유리수의 환보다 훨씬 큰 환이지만, 아이디얼의 모양은 같습니다.
:::

:::counterexample[주 아이디얼 정역이지만 이산 값매김환이 아닌 환]
$\mathbb{Z}$에는 서로 연관원이 아닌 기약원 $2$, $3$이 있습니다. $\pi$가 균등화원이라면 $2$와 $3$이 모두 $\pi$의 거듭제곱과 가역원의 곱이어야 하는데, 그러면 둘 다 $\pi$로 나누어떨어져 $\pi$가 가역원이 됩니다. $\mathbb{Z}$의 극대 아이디얼이 여럿이라는 것과 같은 이야기입니다.
:::

:::counterexample[전사가 아닌 값]
$L^{\times}$의 모든 원소를 $0$으로 보내는 함수는 부등식을 만족하는 군 준동형이지만 전사가 아닙니다. 이 함수로 (3)의 $D_v$를 만들면 $L$ 전체이고, 체는 이산 값매김환이 아닙니다.
:::

## 확인 질문

:::check[v(z) 와 v(w) 가 다르면 v(z + w) 는 무엇인가?]
작은 쪽과 같습니다. $v(z) < v(w)$라 하면 $z + w \ne 0$이고 $v(z + w) \ge v(z)$입니다. $v(z + w) > v(z)$라면 $z = (z + w) - w$에서 $v(z)$가 $v(z + w)$와 $v(w)$의 최솟값 이상이 되어 $v(z)$보다 커지므로 모순입니다.
:::

:::check[이산 값매김환 D 와 그 분수체 K 사이에 다른 부분환이 있는가?]
없습니다. $D \subseteq C \subseteq K$이고 $C \ne D$인 부분환 $C$에는 $v(z) < 0$인 $z$가 있습니다. $z = u\pi^{-n}$, $n \ge 1$이므로 $\pi^{-1} = u^{-1}z\pi^{n-1} \in C$이고, $K$의 모든 원소가 $D$의 원소와 $\pi^{-1}$의 거듭제곱의 곱이므로 $C = K$입니다.
:::
