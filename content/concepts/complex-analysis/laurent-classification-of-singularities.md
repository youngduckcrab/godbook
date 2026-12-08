---
title: 로랑 계수로 보는 특이점의 분류
title_en: Classification of Singularities by Laurent Coefficients
aliases: [로랑 급수와 특이점의 분류, 주요부로 보는 특이점의 분류, classification of isolated singularities by Laurent series]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "고립 특이점 a 에서 f 의 로랑 계수를 (c_k), (d_k) 라 하면, a 가 제거가능인 것은 모든 d_k 가 0 일 때, 위수 m 인 극인 것은 d_m ≠ 0 이고 m 보다 큰 k 에서 d_k = 0 일 때, 진성 특이점인 것은 어떤 자연수 K 를 잡아도 K 보다 큰 k 에서 d_k ≠ 0 인 것이 있을 때이다. 극이면 주요부는 유한 합이다."
requires: [isolated-singularity, pole-and-its-order, principal-part, well-ordering-principle, complex-number, complex-field, power-of-a-complex-number, complex-finite-sum, complex-series, complex-plane-as-metric-space, complex-derivative, laurent-series, laurent-expansion-on-punctured-disk, laurent-series-examples, complex-exponential-function, factorial-from-zero]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.2절 Isolated singularities, 5.2.1 소절, Corollary 5.2.3, Definition 5.2.4 와 그 뒤 문단 (p.126); 5.2.2 소절, Proposition 5.2.5 와 그 뒤 문단, Exercise 5.2.13 (p.127); Definition 5.2.6 뒤 문단 (p.128); 4.4절 Laurent series, 1/(1 − z) 의 전개 (p.107), Exercise 4.4.5 (p.108)"
    checked: original
    note: "출처 Proposition 5.2.5(p.127)는 로랑 급수 Σ_{n=−∞}^{∞} c_n (z − p)^n 으로 (i) 제거가능 ⇔ n < 0 에서 c_n = 0, (ii) 위수 k 인 극 ⇔ n < −k 에서 c_n = 0 이고 c_{−k} ≠ 0, (iii) 진성 ⇔ 무한히 많은 음의 n 에서 c_n ≠ 0 을 진술하고, 증명은 Exercise 5.2.13 으로 남긴다. 명제 뒤 문단은 구멍 뚫린 원판 위의 로랑 급수의 유일성이 요점이라 적는다. 이 항목의 (1), (3), (4)가 그 셋이다. 이 사이트는 로랑 급수를 두 수열로 쓰므로 출처의 c_{−k} 가 d_k 이고, '무한히 많은'을 '모든 자연수 K 에 K 보다 큰 k 가 있어 d_k ≠ 0'으로 적는다. Definition 5.2.6 뒤 문단(p.128)은 같은 분류를 '주요부가 0, 0 이 아닌 유한 합, 무한 합'으로 다시 말한다. (2)는 Corollary 5.2.3 (ii)(p.126)의 '(z − p)^k f 가 p 가까이에서 유계(제거가능)이면 f 는 p 에서 극이거나 제거가능 특이점을 가진다'를 로랑 계수의 조건으로 적은 것이고, 이 항목은 (3)의 증명에 쓴다. (3)의 (ii)는 Definition 5.2.4 뒤 문단(p.126)의 꼴 f = g/(z − p)^k 의 g 에 관한 것이다. 반례 '$1/(z(z - 1))$의 바깥 영역의 급수' 는 출처 4.4절(p.107)이 1/(1 − z) 를 ann(0; 1, ∞) 에서 음의 거듭제곱만으로 전개한 것, Exercise 4.4.5 c)(p.108)가 1/((z − 1)(z − 2)) 를 ann(0; 2, ∞) 에서 전개하게 하는 것과 같은 발상(가운데 점이 진성 특이점이 아닌데 바깥 원환에서는 음의 거듭제곱이 끝없이 나오는 급수)이다."
  - ref: beck-first-course-complex-analysis
    loc: "Classification of Singularities 절, Proposition singlaurent 와 증명, source/sec_classificationsingul.ptx:453–552; Example ex_sinoverz3, source/sec_classificationsingul.ptx:554–569; 8장 연습문제 ex_8_4, ex_8_5, source/exercises-chap8.ptx:310–339"
    checked: original
    note: "출처 Proposition singlaurent(453–487줄)는 (a) 제거가능 ⇔ 음의 지수가 없다, (b) 극 ⇔ 음의 지수가 유한 개이고 극의 위수는 c_{−k} ≠ 0 인 가장 큰 k, (c) 진성 ⇔ 음의 지수가 무한히 많다를 진술한다. 증명(488–552줄)은 (a)를 채운 함수의 멱급수와 로랑 급수의 유일성으로, (b)를 Corollary cor_orderofpole 의 꼴 f = (z − z₀)^{−n} g 에 g 의 멱급수를 넣어 계수를 옮기는 것으로 보이고, (c)는 정의에서 나온다고 한다. 이 항목은 (b) 대신 (z − a)^m f 의 계수를 옮기는 규칙(구멍 뚫린 원판 위의 로랑 전개의 (4))과 (1)로 (2)를 얻고, 위수의 최소성으로 (3)을 보인다. (3)의 g(a) = d_m 은 출처의 증명에서 g(z₀) = c_{−n} ≠ 0 으로 나오는 것과 같다. Example ex_sinoverz3(554–569줄)은 sin(z)/z³ = z^{−2} − 1/3! + ⋯ 에서 극의 위수를 0 이 아닌 계수의 가장 작은 거듭제곱 −2 로 읽는데, 이 로랑 급수는 z^{−1} 의 계수가 0 이다. 예시 '중간 계수가 $0$인 극' 은 같은 현상(위수보다 작은 첨자의 계수가 0)을 exp 로 보인다. 8장 연습문제 ex_8_4, ex_8_5(exercises-chap8.ptx:310–339)는 1/((z − 1)(z + 1)) 을 1 중심으로, 1/(z(z − 2)²) 을 2 중심으로 각각 |z − 1| > 2, |z − 2| > 2 에서 수렴하는 로랑 급수로 전개하게 하고(답의 급수는 음의 거듭제곱이 끝없이 있다), 반례 '$1/(z(z - 1))$의 바깥 영역의 급수' 와 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
고립 특이점, 제거가능 특이점, 채운 함수, 극, 진성 특이점, $(z - a)^k f$는 [[isolated-singularity|고립 특이점]]의 것이고, 극의 위수는 [[pole-and-its-order|극과 극의 위수]]의 것이다. 한 점에서의 로랑 계수는 [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]], 주요부는 [[principal-part|주요부]]의 것이다. 자연수 전체의 집합 $\mathbb{N} = \{1, 2, 3, \dots\}$은 [[well-ordering-principle|정렬 원리]], 복소수의 유한 합은 [[complex-finite-sum]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $a \in G$이며, $f : G - \{a\} \to \mathbb{C}$는 정칙함수이고 그 $a$에서의 로랑 계수가 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$이다.

1. (**제거가능 특이점**) $a$가 $f$의 제거가능 특이점인 것은 정확히 모든 자연수 $k$에서 $d_k = 0$일 때, 곧 $f$의 $a$에서의 주요부가 값이 늘 $0$인 함수일 때이다. 이때 $f$를 $a$에서 채운 함수 $F$는 $F(a) = c_0$을 만족하고, $B(a, R) \subseteq G$인 모든 양의 실수 $R$과 $B(a, R)$의 모든 $z$에서 $F(z) = \sum_{k=0}^{\infty} c_k (z - a)^k$이다.
2. (거듭제곱을 곱한 함수) $k$가 $0$ 이상인 정수이면, $a$가 $(z - a)^k f$의 제거가능 특이점인 것은 정확히 $k$보다 큰 모든 자연수 $j$에서 $d_j = 0$일 때이다.
3. (**극과 그 위수**) $m$이 자연수이면, $a$가 $f$의 위수 $m$인 극인 것은 정확히 $d_m \ne 0$이고 $m$보다 큰 모든 자연수 $k$에서 $d_k = 0$일 때이다. 이때
   - (i) $f$의 $a$에서의 주요부는 $z \ne a$에서의 값이
     $$
     \sum_{k=1}^{m} d_k (z - a)^{-k}
     $$
     인 함수이다.
   - (ii) [[pole-and-its-order|극과 극의 위수]]의 (1)의 $g$, 곧 $(z - a)^m f$를 $a$에서 채운 함수는 $g(a) = d_m$을 만족한다.
4. (**진성 특이점**) 다음 둘은 서로 같다.
   - (i) $a$는 $f$의 제거가능 특이점이거나 극이다.
   - (ii) 자연수 $K$가 있어 $K$보다 큰 모든 자연수 $k$에서 $d_k = 0$이다.

   따라서 $a$가 $f$의 진성 특이점인 것은 정확히, 모든 자연수 $K$에서 $K$보다 큰 자연수 $k$가 있어 $d_k \ne 0$일 때이다.
:::

:::english
Isolated singularities, removable singularities, filled functions, poles, essential singularities and $(z - a)^k f$ are those of the entry on isolated singularities, and the order of a pole is that of the entry on poles and their orders. Laurent coefficients at a point are those of the entry on Laurent expansions on a punctured disk, and the principal part is that of the entry on principal parts.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $a \in G$, and $f : G - \{a\} \to \mathbb{C}$ is a holomorphic function whose Laurent coefficients at $a$ are $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$.

1. (**Removable singularities**) $a$ is a removable singularity of $f$ exactly when $d_k = 0$ for every natural number $k$, that is, when the principal part of $f$ at $a$ is the function whose value is always $0$. In this case the filled function $F$ of $f$ at $a$ satisfies $F(a) = c_0$, and $F(z) = \sum_{k=0}^{\infty} c_k (z - a)^k$ for every positive real $R$ with $B(a, R) \subseteq G$ and every $z$ in $B(a, R)$.
2. (Multiplying by a power) If $k$ is an integer with $k \ge 0$, then $a$ is a removable singularity of $(z - a)^k f$ exactly when $d_j = 0$ for every natural number $j > k$.
3. (**Poles and their orders**) If $m$ is a natural number, then $a$ is a pole of order $m$ of $f$ exactly when $d_m \ne 0$ and $d_k = 0$ for every natural number $k > m$. In this case
   - (i) the principal part of $f$ at $a$ is the function whose value at $z \ne a$ is
     $$
     \sum_{k=1}^{m} d_k (z - a)^{-k};
     $$
   - (ii) the function $g$ of (1) of the entry on poles and their orders, namely the filled function of $(z - a)^m f$ at $a$, satisfies $g(a) = d_m$.
4. (**Essential singularities**) The following two are equivalent.
   - (i) $a$ is a removable singularity or a pole of $f$.
   - (ii) There is a natural number $K$ such that $d_k = 0$ for every natural number $k > K$.

   Hence $a$ is an essential singularity of $f$ exactly when, for every natural number $K$, there is a natural number $k > K$ with $d_k \ne 0$.
:::

## 직관

[[principal-part|주요부]]는 $a$ 둘레에서 $f$의 "특이한 몫"을 모두 떠맡는 부분이었습니다. 그러니 $a$가 어떤 특이점인지는 주요부를 보면 알 수 있습니다. 주요부가 없으면 $a$는 메워지고, 주요부가 $0$이 아닌 유한 합이고 계수가 $0$이 아닌 가장 높은 거듭제곱이 $(z - a)^{-m}$이면 $(z - a)^m$을 곱해 메울 수 있으므로 위수 $m$인 극이며, 주요부가 끝없이 이어지면 어떤 거듭제곱을 곱해도 메워지지 않습니다.

(3)에서 위수는 $0$이 아닌 $d_k$ 가운데 가장 큰 첨자입니다. 그보다 작은 첨자의 $d_k$는 $0$이어도 됩니다. 그리고 극을 메운 함수 $g$의 중심값 $g(a)$는 맨 앞의 계수 $d_m$입니다. $(z - a)^m$을 곱하면 $d_m (z - a)^{-m}$이 상수항 $d_m$이 되기 때문입니다.

이 판정은 구멍 뚫린 원판, 곧 $a$ 바로 둘레에서의 로랑 계수로만 합니다. 같은 함수라도 $a$에서 떨어진 원환 영역에서 수렴하는 로랑 급수는 계수가 다르고, 그 계수를 이 판정에 넣으면 틀린 답이 나올 수 있습니다(아래 반례).

## 증명

:::idea
(1)은 주요부를 빼면 제거가능하다는 것과, 메워지는 함수의 로랑 계수에는 음의 거듭제곱이 없다는 것에서 나옵니다. (2)는 $(z - a)^k f$의 로랑 계수가 $f$의 계수의 첨자를 $k$만큼 옮긴 것이라는 데에 (1)을 씁니다. (3)은 (2)를 $k = m$과 $k = m - 1$에 쓰고 극의 위수가 가장 작은 지수라는 것을 씁니다. (4)는 $d_k$가 $0$이 아닌 첨자들 가운데 가장 큰 것을 정렬 원리로 잡습니다.
:::

:::hint
(4)의 (ii) ⇒ (i)에서 $B = \{j \in \mathbb{N} : j\text{보다 큰 모든 자연수 } k\text{에서 } d_k = 0\}$의 최소 원소 $m$을 봅니다. $d_m \ne 0$이면 (3)으로 극이고, $d_m = 0$이면 $m = 1$이어야 합니다.
:::

:::proof
**(1)의 증명.** $a$가 $f$의 제거가능 특이점이고 채운 함수가 $F : G \to \mathbb{C}$라 하면 $F$는 정칙이고 $G - \{a\}$에서 $F = f$이므로, [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (5)에 의해 모든 자연수 $k$에서 $d_k = 0$입니다.

거꾸로 모든 $d_k$가 $0$이면 $z \ne a$에서 주요부의 값은 항이 모두 $0$인 급수의 합이므로 $0$입니다([[complex-series|복소 급수]]의 (3)). 그러면 $G - \{a\}$에서 $f$와 $f - P$($P$는 주요부)가 같은 함수이고, [[principal-part|주요부]]의 (3)에 의해 $a$는 $f$의 제거가능 특이점이며, 채운 함수는 $F(a) = c_0$이고 $B(a, R) \subseteq G$이면 $B(a, R)$에서 $F(z) = \sum_{k=0}^{\infty} c_k (z - a)^k$입니다. 주요부가 값이 늘 $0$인 함수인 것과 모든 $d_k$가 $0$인 것이 같다는 것도 봅니다. 모든 $d_k$가 $0$이면 주요부의 값이 늘 $0$임은 방금 보았습니다. 거꾸로 주요부가 값이 늘 $0$인 함수이면, 계수가 모두 $0$인 로랑 급수가 $\mathbb{C} - \{a\}$ 위에서 그 함수로 수렴하므로([[laurent-series|로랑 급수]]의 (2)와 복소 급수의 (3)) 구멍 뚫린 원판 위의 로랑 전개의 (6)($G = \mathbb{C}$, $R = 1$)에 의해 그 함수의 로랑 계수는 모두 $0$이고, 주요부의 (2)에 의해 그 계수의 $d_k$는 $f$의 $d_k$이므로 모든 $d_k$가 $0$입니다.

**(2)의 증명.** [[isolated-singularity|고립 특이점]]의 (2)에 의해 $(z - a)^k f$는 $G - \{a\}$ 위의 정칙함수이고, 구멍 뚫린 원판 위의 로랑 전개의 (4)의 (i)($m = k \ge 0$)에 의해 그 $a$에서의 로랑 계수 $(d'_j)_{j \ge 1}$은 $d'_j = d_{j+k}$입니다. $k = 0$이면 $(z - a)^0 f = f$입니다. (1)을 $(z - a)^k f$에 쓰면, $a$가 그 제거가능 특이점인 것은 정확히 모든 자연수 $j$에서 $d_{j+k} = 0$일 때, 곧 $k$보다 큰 모든 자연수에서 $d$가 $0$일 때입니다.

**(3)의 증명.** ⇒ 방향. $a$가 위수 $m$인 극이면 [[pole-and-its-order|극과 극의 위수]]의 (2)에 의해 $a$는 $(z - a)^m f$의 제거가능 특이점이고 $(z - a)^{m-1} f$의 제거가능 특이점이 아닙니다($0 \le m - 1 < m$). (2)를 $k = m$에 쓰면 $m$보다 큰 모든 $k$에서 $d_k = 0$입니다. (2)를 $k = m - 1$에 쓰면 $m - 1$보다 큰 어떤 자연수 $j$에서 $d_j \ne 0$인데, $j > m$이면 $d_j = 0$이므로 $j = m$이고 $d_m \ne 0$입니다.

⇐ 방향. 조건이 성립하면 (2)에 의해 $a$는 $(z - a)^m f$의 제거가능 특이점이고, $m - 1$보다 큰 $m$에서 $d_m \ne 0$이므로 $(z - a)^{m-1} f$의 제거가능 특이점이 아닙니다. $a$가 $f$의 제거가능 특이점이라면 고립 특이점의 (4)의 (iii)에 의해 $(z - a)^{m-1} f$의 제거가능 특이점이 되므로, $a$는 $f$의 제거가능 특이점이 아닙니다. 따라서 극의 정의에 의해 $a$는 $f$의 극이고 $m \in A_f$이므로 그 위수 $j$는 $m$ 이하입니다. $j < m$이라면 $m - 1$은 $j \le m - 1$인 자연수이므로 극과 극의 위수의 (2)에 의해 $a$가 $(z - a)^{m-1} f$의 제거가능 특이점이 되어 어긋납니다. 따라서 $j = m$입니다.

(i) $k > m$에서 $d_k (z - a)^{-k} = 0$이므로 복소 급수의 (4)($K = m$)와 (3)에 의해 $z \ne a$에서 주요부의 값은 유한 합 $\sum_{k=1}^{m} d_k (z - a)^{-k}$입니다.

(ii) 구멍 뚫린 원판 위의 로랑 전개의 (4)의 (i)에 의해 $(z - a)^m f$의 $a$에서의 로랑 계수 $(c'_k)_{k \ge 0}$은 $0 \le k < m$에서 $c'_k = d_{m-k}$이므로 $c'_0 = d_m$입니다. $g$는 $(z - a)^m f$를 $a$에서 채운 함수이므로 (1)을 $(z - a)^m f$에 쓰면 $g(a) = c'_0 = d_m$입니다.

**(4)의 증명.** (i) ⇒ (ii). $a$가 제거가능 특이점이면 (1)에 의해 $K = 1$이, 위수 $m$인 극이면 (3)에 의해 $K = m$이 조건을 만족합니다.

(ii) ⇒ (i). $B = \{j \in \mathbb{N} : j\text{보다 큰 모든 자연수 } k\text{에서 } d_k = 0\}$으로 두면 $K \in B$이므로 $B$는 공집합이 아니고, [[well-ordering-principle|정렬 원리]]의 (2)에 의해 최소 원소 $m$을 갖습니다. $d_m \ne 0$이면 (3)에 의해 $a$는 위수 $m$인 극입니다. $d_m = 0$이라 합시다. $m \ge 2$이면 $m - 1$보다 큰 자연수 $k$는 $k = m$이거나 $k > m$이므로 $d_k = 0$이고, $m - 1 \in B$가 되어 최소성과 어긋납니다. 따라서 $m = 1$이고, $d_1 = 0$과 $1 \in B$에서 모든 자연수 $k$에서 $d_k = 0$이므로 (1)에 의해 $a$는 제거가능 특이점입니다.

마지막 문장. 진성 특이점은 제거가능 특이점도 극도 아닌 고립 특이점이므로, $a$가 진성 특이점인 것은 정확히 (i)이 성립하지 않을 때, 곧 (ii)가 성립하지 않을 때입니다. (ii)의 부정은 "모든 자연수 $K$에서 $K$보다 큰 자연수 $k$가 있어 $d_k \ne 0$"입니다.
:::

## 예시와 반례

:::example[중간 계수가 $0$인 극]
$z \ne 0$에서 $f(z) = \exp(z)/z^3 - 1/z^2$으로 정한 $f : \mathbb{C} - \{0\} \to \mathbb{C}$를 $G = \mathbb{C}$, $a = 0$으로 봅니다. $\exp|_{\mathbb{C} - \{0\}}$의 $0$에서의 로랑 계수는 $c_k = (k!)^{-1}$이고 $d_k$는 모두 $0$입니다(주요부 항목의 예시 '$\exp(z)/z^2$의 주요부' 와 같은 계산). [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (4)의 (ii)를 $n = 3$으로 쓰면 $\exp(z)/z^3$의 로랑 계수는 $d_1 = c_2 = 1/2$, $d_2 = c_1 = 1$, $d_3 = c_0 = 1$, $k \ge 4$에서 $d_k = 0$입니다. 한편 $z^{-2}$을 값으로 하는 함수의 로랑 계수는 $d_2 = 1$이고 나머지가 모두 $0$입니다(이 계수의 로랑 급수가 $\mathbb{C} - \{0\}$ 위에서 그 함수로 수렴하므로 같은 항목의 (6)). (7)로 빼면 $f$의 $0$에서의 로랑 계수는
$$
\begin{gathered}
d_1 = \frac{1}{2}, \quad d_2 = 0, \quad d_3 = 1, \\
d_k = 0 \quad (k \ge 4)
\end{gathered}
$$
입니다. (3)에 의해 $0$은 $f$의 위수 $3$인 극이고, 주요부는 $z \ne 0$에서 $1/z^3 + 1/(2z)$이며, $z^3 f$를 채운 함수의 $0$에서의 값은 $d_3 = 1$입니다. $d_2 = 0$이어도 위수는 $0$이 아닌 계수의 가장 큰 첨자 $3$입니다.
:::

:::counterexample[$1/(z(z - 1))$의 바깥 영역의 급수]
$z$에서의 값이 $1/(z(z - 1))$인 함수 $f : \mathbb{C} - \{0, 1\} \to \mathbb{C}$를 생각합니다. [[laurent-series-examples|로랑 전개의 예]]의 (1)의 (iii)에 의해 중심이 $0$이고 $c_k$가 모두 $0$이며 $d_1 = 0$, $k \ge 2$에서 $d_k = 1$인 로랑 급수는 $\{z : 1 < |z|\}$ 위에서 $f$로 수렴합니다. 이 급수의 $d_k$는 모든 $k \ge 2$에서 $0$이 아니지만 $0$은 $f$의 진성 특이점이 아닙니다. 같은 예의 (1)의 (i)에 의해 $G = \mathbb{C} - \{1\}$에서 $f$의 $0$에서의 로랑 계수는 $d_1 = -1$, $k \ge 2$에서 $d_k = 0$이므로 (3)에 의해 $0$은 단순극입니다. 판정에 쓰는 것은 $0$ 둘레의 구멍 뚫린 원판에서의 로랑 계수이고, $0$에서 떨어진 원환 영역에서 수렴하는 로랑 급수의 계수가 아닙니다.
:::

## 확인 질문

:::check[$a$가 $f$의 진성 특이점이면, $0$ 이상인 정수 $k$에서 $(z - a)^k f$에 대해 $a$는 무엇인가?]
진성 특이점입니다. [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (4)의 (i)에 의해 $(z - a)^k f$의 로랑 계수는 $d'_j = d_{j+k}$입니다. 자연수 $K$가 주어지면 (4)에 의해 $K + k$보다 큰 자연수 $l$이 있어 $d_l \ne 0$이고, $j = l - k$로 두면 $j > K$이고 $d'_j = d_l \ne 0$입니다. 다시 (4)에 의해 $a$는 $(z - a)^k f$의 진성 특이점입니다.
:::

:::check[$a$에서의 로랑 계수가 $d_1 = 5$이고 나머지 $d_k$가 모두 $0$이면 $a$는 무엇이고, $(z - a) f$를 채운 함수의 $a$에서의 값은?]
(3)에서 $m = 1$이므로 $a$는 단순극이고, (3)의 (ii)에 의해 그 값은 $d_1 = 5$입니다.
:::
