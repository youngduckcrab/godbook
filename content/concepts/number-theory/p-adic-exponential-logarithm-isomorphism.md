---
title: p진 지수함수와 로그의 동형
title_en: The Isomorphism Given by the p-adic Exponential and Logarithm
aliases: [p진 지수와 로그는 서로 역함수, 1 가까이의 가역원의 군, 1 가까이의 p진 가역원의 구조, p-adic exponential and logarithm are inverse, structure of units near 1]
kind: theorem
field: number-theory
msc: ["11S80", "11S25"]
level: undergrad
summary: "p진 지수함수와 p진 로그는 0 가까이와 1 가까이에서 서로 역함수이고, 덧셈군을 곱셈군으로 옮기는 거리를 보존하는 동형이다. 그래서 1 가까이의 가역원의 군은 p진 정수의 덧셈군과 동형이고, 그 안에는 1 이 아닌 유한 위수의 원소가 없다. p 가 2 이면 정의역 전체에서 로그의 핵은 1 과 −1 이다."
requires: [prime-number, p-adic-numbers, p-adic-integers, p-adic-exponential, p-adic-logarithm, group-isomorphism, p-adic-absolute-value, p-adic-series]
proof: full
sources:
  - ref: sarkar-p-adic-logarithm
    loc: "1절 Introduction and Motivation, 식 (1.1), p.1"
    checked: original
    note: "출처는 ℚ_p 의 유한 확대체에서 log_p 가 1 + 𝔪^r 에서 𝔪^r 로의 동형이라는 것을 r 이 e/(p − 1) 보다 클 때의 잘 알려진 사실로 적고 증명하지 않는다. e 는 분기 지수이다. ℚ_p 이면 e = 1 이고 𝔪^r 은 이 항목의 p^r 의 배수의 집합이므로, p 가 홀수이면 r ≥ 1, p = 2 이면 r ≥ 2 라는 조건이 되어 이 항목의 (3)의 (ii)와 같은 범위이다. 출처는 이어서 분기 지수가 클 때 log_p 가 1 + 𝔪 에서 𝔪 로의 동형이 아니라고 적는다. ℚ₂ 에서 (5)의 (ii)가 이와 견줄 경우이다."
  - ref: caruso-mezzarobba-p-adic-functions
    loc: "3.1절 Logarithm, Lemma 3.1, p.3–4; 3.2절 Exponentiation, p.5"
    checked: original
    note: "출처는 주어진 x 에서 log y = x 를 뉴턴 방법으로 풀어 exp(x) 를 계산한다. 지수함수와 로그가 서로 역함수라는 것, 곧 이 항목의 (2)를 증명 없이 쓴다. Lemma 3.1 은 두 수의 차가 π^m 의 배수이고 m 이 e/(p − 1) 이상이면 로그의 차도 π^m 의 배수라는 것이다. (3)의 (i)의 로그에 관한 등식에서 왼쪽이 오른쪽 이하라는 부분과 겹친다."
  - ref: semmes-p-adic-numbers
    loc: "p.11, 식 (69) 앞의 문단; p.11–12, 식 (73) 뒤의 문단들"
    checked: original
    note: "출처는 법 p 로 1 과 합동이고 1 이 아닌 x ∈ ℤ_p 의 어떤 거듭제곱도 1 이 아니라는 것을 p 가 홀수일 때 이항정리로 보이고, p = 2 이면 x² = 1 일 수 있음을 적는다. 출처의 ℤ_p 는 이 사이트의 p진 정수환이다. 이 항목의 (4)의 (ii)와 (5)의 유한 위수에 관한 부분과 겹치고, 이 항목은 로그로 증명한다. 식 (69) 앞의 문단은 |x|₂ = 1 이면 x² − 1 이 8 의 배수이고, 거꾸로 1 과의 차가 8 의 배수인 2진 정수가 모두 그런 x 의 제곱이라고 적는다. 예시 '1 + 4Ẑ₂ 의 제곱'과 겹친다."
  - ref: caruso-p-adic-computations
    loc: "1.2.3절 Square roots in Qp, p.12"
    checked: original
    note: "출처는 절댓값이 1 인 c 의 제곱근을 헨젤 보조정리와 뉴턴 방법으로 구하고, p = 2 이면 c 가 법 8 로 1 과 합동일 때만 제곱근이 있다고 적는다. 예시 '1 + 4Ẑ₂ 의 제곱'과 겹치고, 이 항목의 (4)의 (iii)에서 m = 2 인 경우와 이어진다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$와 $|\cdot|_p$, 유리수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, $\widehat{\mathbb{Z}}_p$와 $p^n\widehat{\mathbb{Z}}_p$, $1 + p^n\widehat{\mathbb{Z}}_p$는 [[p-adic-integers|p진 정수환]]의 것이다. $q_p$와 $\exp_p : q_p\widehat{\mathbb{Z}}_p \to \mathbb{Q}_p$는 [[p-adic-exponential|p진 지수함수]]의 것이고, $\log_p : 1 + p\widehat{\mathbb{Z}}_p \to \mathbb{Q}_p$는 [[p-adic-logarithm|p진 로그]]의 것이다. $q_p\widehat{\mathbb{Z}}_p$는 덧셈군으로, $1 + q_p\widehat{\mathbb{Z}}_p$는 곱셈군으로 본다. 동형은 [[group-isomorphism|군의 동형]]의 것이다. $0$이 아닌 정수 $c$에 대하여 $c\,q_p\widehat{\mathbb{Z}}_p = \{cy : y \in q_p\widehat{\mathbb{Z}}_p\}$로 쓴다.

다음이 성립한다.

1. (로그의 크기) $u \in 1 + q_p\widehat{\mathbb{Z}}_p$이면 $|\log_p(u)|_p = |u - 1|_p$이다. 따라서 $\log_p(u) \in q_p\widehat{\mathbb{Z}}_p$이다.
2. (서로 역함수)
   - (i) 모든 $x \in q_p\widehat{\mathbb{Z}}_p$에서 $\log_p(\exp_p(x)) = x$이다.
   - (ii) 모든 $u \in 1 + q_p\widehat{\mathbb{Z}}_p$에서 $\exp_p(\log_p(u)) = u$이다.
3. (동형)
   - (i) $x$에 $\exp_p(x)$를 대응시키는 함수는 군 $q_p\widehat{\mathbb{Z}}_p$에서 군 $1 + q_p\widehat{\mathbb{Z}}_p$로의 동형사상이고, 그 역함수는 $\log_p$를 $1 + q_p\widehat{\mathbb{Z}}_p$로 제한한 것이다. 두 함수는 모두 거리를 보존한다. 곧 모든 $x, y \in q_p\widehat{\mathbb{Z}}_p$와 $u, v \in 1 + q_p\widehat{\mathbb{Z}}_p$에서
     $$
     \begin{aligned}
     &|\exp_p(x) - \exp_p(y)|_p \\
     &\quad = |x - y|_p, \\
     &|\log_p(u) - \log_p(v)|_p \\
     &\quad = |u - v|_p
     \end{aligned}
     $$
     이다.
   - (ii) $n$이 $p^n \ge q_p$인 자연수이면(곧 $p$가 홀수이면 $n \ge 1$, $p = 2$이면 $n \ge 2$) $\exp_p$는 $p^n\widehat{\mathbb{Z}}_p$를 $1 + p^n\widehat{\mathbb{Z}}_p$로 옮긴다. 곧 $\{\exp_p(x) : x \in p^n\widehat{\mathbb{Z}}_p\} = 1 + p^n\widehat{\mathbb{Z}}_p$이다.
4. ($1$ 가까이의 가역원의 군)
   - (i) $s \in \widehat{\mathbb{Z}}_p$에 $\exp_p(q_p s)$를 대응시키는 함수는 $\widehat{\mathbb{Z}}_p$의 덧셈군에서 $1 + q_p\widehat{\mathbb{Z}}_p$로의 동형사상이다.
   - (ii) $u \in 1 + q_p\widehat{\mathbb{Z}}_p$이고 $u^m = 1$인 자연수 $m$이 있으면 $u = 1$이다.
   - (iii) $m$이 자연수이면 $\{u^m : u \in 1 + q_p\widehat{\mathbb{Z}}_p\} = 1 + m\,q_p\widehat{\mathbb{Z}}_p$이다. 이 집합의 원소 $w$에 대하여 $u^m = w$인 $u \in 1 + q_p\widehat{\mathbb{Z}}_p$는 하나뿐이다.
5. ($\log_p$의 정의역 전체)
   - (i) $p$가 홀수이면 $1 + p\widehat{\mathbb{Z}}_p = 1 + q_p\widehat{\mathbb{Z}}_p$이다. 따라서 $\log_p$는 $1 + p\widehat{\mathbb{Z}}_p$에서 $p\widehat{\mathbb{Z}}_p$로의 동형사상이다.
   - (ii) $p = 2$이면 모든 $u \in 1 + 2\widehat{\mathbb{Z}}_2$에 대하여 $u$와 $-u$ 가운데 정확히 하나가 $1 + 4\widehat{\mathbb{Z}}_2$에 속한다. $\log_2(u) = 0$인 $u$는 $1$과 $-1$뿐이고, $\log_2$의 값 전체의 집합은 $4\widehat{\mathbb{Z}}_2$이다.
:::

:::english
Let $p$ be a prime. The field $\mathbb{Q}_p$, the absolute value $|\cdot|_p$, and the convention for reading rational numbers as elements of $\mathbb{Q}_p$ are those of the field of $p$-adic numbers, and $\widehat{\mathbb{Z}}_p$, $p^n\widehat{\mathbb{Z}}_p$, $1 + p^n\widehat{\mathbb{Z}}_p$ are those of the ring of $p$-adic integers. The number $q_p$ and the function $\exp_p : q_p\widehat{\mathbb{Z}}_p \to \mathbb{Q}_p$ are those of the $p$-adic exponential function, and $\log_p : 1 + p\widehat{\mathbb{Z}}_p \to \mathbb{Q}_p$ is the $p$-adic logarithm. We regard $q_p\widehat{\mathbb{Z}}_p$ as an additive group and $1 + q_p\widehat{\mathbb{Z}}_p$ as a multiplicative group. Isomorphisms are isomorphisms of groups. For a nonzero integer $c$ we write $c\,q_p\widehat{\mathbb{Z}}_p = \{cy : y \in q_p\widehat{\mathbb{Z}}_p\}$.

The following hold.

1. (Size of the logarithm) If $u \in 1 + q_p\widehat{\mathbb{Z}}_p$, then $|\log_p(u)|_p = |u - 1|_p$. Hence $\log_p(u) \in q_p\widehat{\mathbb{Z}}_p$.
2. (Mutually inverse)
   - (i) $\log_p(\exp_p(x)) = x$ for all $x \in q_p\widehat{\mathbb{Z}}_p$.
   - (ii) $\exp_p(\log_p(u)) = u$ for all $u \in 1 + q_p\widehat{\mathbb{Z}}_p$.
3. (Isomorphism)
   - (i) The function assigning $\exp_p(x)$ to $x$ is an isomorphism from the group $q_p\widehat{\mathbb{Z}}_p$ to the group $1 + q_p\widehat{\mathbb{Z}}_p$, and its inverse is the restriction of $\log_p$ to $1 + q_p\widehat{\mathbb{Z}}_p$. Both functions preserve distance. That is, for all $x, y \in q_p\widehat{\mathbb{Z}}_p$ and $u, v \in 1 + q_p\widehat{\mathbb{Z}}_p$,
     $$
     \begin{aligned}
     &|\exp_p(x) - \exp_p(y)|_p \\
     &\quad = |x - y|_p, \\
     &|\log_p(u) - \log_p(v)|_p \\
     &\quad = |u - v|_p .
     \end{aligned}
     $$
   - (ii) If $n$ is a natural number with $p^n \ge q_p$ (that is, $n \ge 1$ if $p$ is odd and $n \ge 2$ if $p = 2$), then $\exp_p$ maps $p^n\widehat{\mathbb{Z}}_p$ onto $1 + p^n\widehat{\mathbb{Z}}_p$. That is, $\{\exp_p(x) : x \in p^n\widehat{\mathbb{Z}}_p\} = 1 + p^n\widehat{\mathbb{Z}}_p$.
4. (The group of units near $1$)
   - (i) The function assigning $\exp_p(q_p s)$ to $s \in \widehat{\mathbb{Z}}_p$ is an isomorphism from the additive group of $\widehat{\mathbb{Z}}_p$ to $1 + q_p\widehat{\mathbb{Z}}_p$.
   - (ii) If $u \in 1 + q_p\widehat{\mathbb{Z}}_p$ and $u^m = 1$ for some natural number $m$, then $u = 1$.
   - (iii) If $m$ is a natural number, then $\{u^m : u \in 1 + q_p\widehat{\mathbb{Z}}_p\} = 1 + m\,q_p\widehat{\mathbb{Z}}_p$. For an element $w$ of this set there is only one $u \in 1 + q_p\widehat{\mathbb{Z}}_p$ with $u^m = w$.
5. (The whole domain of $\log_p$)
   - (i) If $p$ is odd, then $1 + p\widehat{\mathbb{Z}}_p = 1 + q_p\widehat{\mathbb{Z}}_p$. Hence $\log_p$ is an isomorphism from $1 + p\widehat{\mathbb{Z}}_p$ to $p\widehat{\mathbb{Z}}_p$.
   - (ii) If $p = 2$, then for every $u \in 1 + 2\widehat{\mathbb{Z}}_2$ exactly one of $u$ and $-u$ belongs to $1 + 4\widehat{\mathbb{Z}}_2$. The only $u$ with $\log_2(u) = 0$ are $1$ and $-1$, and the set of all values of $\log_2$ is $4\widehat{\mathbb{Z}}_2$.
:::

## 직관

$p$진 정수의 곱셈은 덧셈보다 복잡해 보입니다. 이 정리는 $1$ 가까이에서는 곱셈이 덧셈과 똑같다고 말합니다. $1 + q_p\widehat{\mathbb{Z}}_p$의 수를 로그로 옮기면 곱은 합이 되고, 거듭제곱은 배수가 되며, 두 수 사이의 거리는 그대로입니다. 실수에서 양수의 곱셈을 로그로 바꾸어 계산하는 것과 같은 일인데, 실수의 로그는 거리를 바꾸지만 $p$진 로그는 바꾸지 않습니다.

거듭제곱에 관한 물음이 이 덕분에 쉬워집니다. $u^m = 1$을 푸는 것은 $m$배 해서 $0$이 되는 수를 찾는 것이 되고, 답은 $0$, 곧 $u = 1$뿐입니다. $m$제곱이 되는 수를 찾는 것은 $m$의 배수를 찾는 것이 됩니다. (4)가 이 두 가지를 적은 것입니다.

$p = 2$에서는 로그의 정의역이 지수함수의 값 전체보다 큽니다. 남는 부분은 $-1$을 곱해서 얻는 것이 전부입니다. $-1$의 로그가 $0$이므로 로그는 부호를 구별하지 못하고, 그래서 정의역 전체에서는 역함수가 없습니다.

두 급수를 서로 대입해서 (2)를 확인하는 길도 생각할 수 있지만, 그러려면 무한 합의 거듭제곱을 다시 펼쳐 모으는 일을 하나하나 정당화해야 합니다. 여기서는 로그를 극한으로 나타낸 식을 써서 대입을 피합니다.

## 증명

:::idea
(1)은 $1/k$의 크기가 $1/k!$의 크기를 넘지 않는다는 데서 나온다. (2)의 (i)은 로그의 극한 공식에 $\exp_p(x)$를 넣어 본다. $\exp_p(x)$의 $p^n$제곱은 $\exp_p(p^n x)$이므로 급수의 둘째 항만 남는다. (ii)는 (i)과 (1)에서 나온다. 로그가 같은 두 수의 몫은 로그가 $0$이고, 로그가 $0$이면 (1)에 의해 $1$이다.
:::

:::hint
$x^k/k = (k - 1)! \cdot x^k/k!$이다.
:::

:::hint
$\bigl( \exp_p(p^n x) - 1 \bigr)/p^n$을 급수로 쓰고 $x$와의 차를 재어 보자.
:::

:::hint
$v = \exp_p(\log_p(u))$라 하면 $\log_p(v)$는 무엇인가?
:::

:::proof
**(1).** $x = u - 1$이라 하면 $x \in q_p\widehat{\mathbb{Z}}_p$이다. $x = 0$이면 $\log_p(1) = 0$이므로 양변이 $0$이다. $x \ne 0$이라 하자. $k \ge 2$이면 $|(k - 1)!|_p \le 1$이므로([[p-adic-absolute-value|p진 절댓값]]의 (3)의 (i)) [[p-adic-exponential|p진 지수함수]]의 (3)에 의해
$$
\begin{aligned}
\left| \frac{x^k}{k} \right|_p &= |(k - 1)!|_p \left| \frac{x^k}{k!} \right|_p \\
&\le \left| \frac{x^k}{k!} \right|_p < |x|_p
\end{aligned}
$$
이다. 로그급수에서 $k = 1$인 항은 $x$이고 나머지 항의 절댓값은 모두 $|x|_p$보다 작으므로, [[p-adic-series|p진 급수]]의 (3)의 (ii)에 의해 $|\log_p(u)|_p = |x|_p \le 1/q_p$이다.

**(2).** (i) $x \in q_p\widehat{\mathbb{Z}}_p$이고 $u = \exp_p(x)$라 하자. [[p-adic-exponential|p진 지수함수]]의 (4)에 의해 $u \in 1 + q_p\widehat{\mathbb{Z}}_p \subseteq 1 + p\widehat{\mathbb{Z}}_p$이다. 자연수 $n$에 대하여 그 항목의 (5)의 (ii)에 의해 $u^{p^n} = \exp_p(p^n x)$이다. 급수의 처음 두 항은 $1$과 $p^n x$이므로 [[p-adic-series|p진 급수]]의 (4)에 의해
$$
\frac{u^{p^n} - 1}{p^n} - x = \sum_{k=2}^{\infty} p^{n(k-1)}\,\frac{x^k}{k!}
$$
이다. $k \ge 2$이면 $|p^{n(k-1)}|_p \le p^{-n}$이고 $|x^k/k!|_p \le |x|_p \le 1$이므로([[p-adic-exponential|p진 지수함수]]의 (3)) 오른쪽의 절댓값은 $p^{-n}$ 이하이다([[p-adic-series|p진 급수]]의 (3)의 (i)). 따라서 왼쪽은 $n$이 커질 때 $0$으로 간다. [[p-adic-logarithm|p진 로그]]의 (3)에 의해 $\log_p(u) = x$이다.

(ii) $u \in 1 + q_p\widehat{\mathbb{Z}}_p$라 하자. (1)에 의해 $\log_p(u) \in q_p\widehat{\mathbb{Z}}_p$이므로 $v = \exp_p(\log_p(u))$가 정의되고 $v \in 1 + q_p\widehat{\mathbb{Z}}_p$이다. (i)에 의해 $\log_p(v) = \log_p(u)$이다. $uv^{-1} \in 1 + q_p\widehat{\mathbb{Z}}_p$이고([[p-adic-exponential|p진 지수함수]]의 (1)) [[p-adic-logarithm|p진 로그]]의 (4)에 의해 $\log_p(uv^{-1}) = \log_p(u) - \log_p(v) = 0$이다. (1)에 의해 $|uv^{-1} - 1|_p = 0$이므로 $u = v$이다.

**(3).** (i) [[p-adic-exponential|p진 지수함수]]의 (4), (5)에 의해 $\exp_p$는 $q_p\widehat{\mathbb{Z}}_p$에서 $1 + q_p\widehat{\mathbb{Z}}_p$로의 군 준동형이다. (1)과 (2)에 의해 $\log_p$를 제한한 함수가 그 역함수이므로 $\exp_p$는 전단사이고 동형사상이다. 첫째 등식은 [[p-adic-exponential|p진 지수함수]]의 (6)이다. 둘째 등식은 첫째 등식에 $x = \log_p(u)$, $y = \log_p(v)$를 넣은 것이다.

(ii) $p^n \ge q_p$이고 $q_p$는 $p$의 거듭제곱이므로 $p^n\widehat{\mathbb{Z}}_p \subseteq q_p\widehat{\mathbb{Z}}_p$이다. $x \in q_p\widehat{\mathbb{Z}}_p$이면 $|\exp_p(x) - 1|_p = |x|_p$이므로 $x \in p^n\widehat{\mathbb{Z}}_p$인 것은 정확히 $\exp_p(x) \in 1 + p^n\widehat{\mathbb{Z}}_p$일 때이다. $\exp_p$는 $1 + q_p\widehat{\mathbb{Z}}_p$로의 전사이므로 주장이 나온다.

**(4).** (i) $s$에 $q_p s$를 대응시키는 함수는 $\widehat{\mathbb{Z}}_p$의 덧셈군에서 $q_p\widehat{\mathbb{Z}}_p$로의 동형사상이다. 분배법칙으로 준동형이고, $q_p \ne 0$이므로 단사이며, 전사인 것은 $q_p\widehat{\mathbb{Z}}_p$의 정의이다. 이것과 (3)의 (i)의 동형사상을 합성한다([[group-isomorphism|군의 동형]]의 (2)).

(ii) [[p-adic-logarithm|p진 로그]]의 (5)에 의해 $\log_p(u) = 0$이므로 (1)에 의해 $u = 1$이다.

(iii) $u \in 1 + q_p\widehat{\mathbb{Z}}_p$이면 (2)의 (ii)와 [[p-adic-exponential|p진 지수함수]]의 (5)의 (ii)에 의해 $u^m = \exp_p(m \log_p(u))$이다. $\log_p(u)$는 $q_p\widehat{\mathbb{Z}}_p$의 모든 값을 가지므로 왼쪽 집합은 $\{\exp_p(x) : x \in m\,q_p\widehat{\mathbb{Z}}_p\}$이다. $m$에서 $p$의 지수를 $e$, $q_p = p^h$라 하자. $x \in m\,q_p\widehat{\mathbb{Z}}_p$인 것은 $|x/m|_p \le p^{-h}$인 것, 곧 $|x|_p \le p^{-(e+h)}$인 것이므로 $m\,q_p\widehat{\mathbb{Z}}_p = p^{e+h}\widehat{\mathbb{Z}}_p$이다. $p^{e+h} \ge q_p$이므로 (3)의 (ii)에 의해 주장이 나온다. $u, u' \in 1 + q_p\widehat{\mathbb{Z}}_p$이고 $u^m = u'^m$이면 $(u'u^{-1})^m = 1$이므로 (ii)에 의해 $u' = u$이다.

**(5).** (i) $p$가 홀수이면 $q_p = p$이므로 (3)의 (i)을 다시 쓴 것이다. 동형사상의 역함수는 동형사상이다([[group-isomorphism|군의 동형]]의 (1)).

(ii) $u \in 1 + 2\widehat{\mathbb{Z}}_2$라 하자. $u \equiv b \pmod 4$인 정수 $b$가 있다([[p-adic-integers|p진 정수환]]의 (5)의 (i)). $u \equiv 1 \pmod 2$이므로 $b$는 홀수이고, $b \equiv 1 \pmod 4$이거나 $b \equiv -1 \pmod 4$이다. 앞의 경우 $u \in 1 + 4\widehat{\mathbb{Z}}_2$이고, 뒤의 경우 $-u \in 1 + 4\widehat{\mathbb{Z}}_2$이다. $1 \not\equiv -1 \pmod 4$이므로 둘이 함께 속하지는 않는다. 속하는 쪽을 $u_1$이라 하자. [[p-adic-logarithm|p진 로그]]의 (4), (5)에 의해 $\log_2(-u) = \log_2(-1) + \log_2(u) = \log_2(u)$이므로 $\log_2(u) = \log_2(u_1)$이다. (3)의 (i)에 의해 $\log_2(u_1)$은 $4\widehat{\mathbb{Z}}_2$의 모든 값을 가지고 다른 값은 갖지 않는다. $\log_2(u) = 0$이면 (1)에 의해 $u_1 = 1$이므로 $u$는 $1$이거나 $-1$이다. 거꾸로 두 수의 로그는 $0$이다.
:::

## 예시와 반례

:::example[1 + 4Ẑ₂ 의 제곱]
$p = 2$, $m = 2$이면 (4)의 (iii)에 의해 $1 + 4\widehat{\mathbb{Z}}_2$의 원소의 제곱 전체는 $1 + 8\widehat{\mathbb{Z}}_2$입니다. 그래서 $17$은 $\mathbb{Q}_2$에서 제곱수이고, 제곱근 가운데 하나는 $4$로 나눈 나머지가 $1$입니다. 실제로 $9^2 = 81 = 17 + 64$이므로 $9$는 그 제곱근의 어림입니다. $5$는 $1 + 8\widehat{\mathbb{Z}}_2$에 들지 않으므로 $1 + 4\widehat{\mathbb{Z}}_2$의 어떤 원소의 제곱도 아닙니다.
:::

:::example[p 와 서로소인 거듭제곱근]
$p = 7$, $m = 3$이면 $3$은 $7$로 나누어떨어지지 않으므로 $3 \cdot 7\widehat{\mathbb{Z}}_7 = 7\widehat{\mathbb{Z}}_7$입니다. (4)의 (iii)에 의해 $1 + 7\widehat{\mathbb{Z}}_7$의 모든 원소는 그 안에 세제곱근을 꼭 하나 갖습니다. 예컨대 $8$의 세제곱근 가운데 $1 + 7\widehat{\mathbb{Z}}_7$에 드는 것이 하나 있습니다. $2^3 = 8$이지만 $2$는 이 집합에 들지 않으므로, 이것은 $2$가 아닌 다른 세제곱근입니다. $36 = 1 + 7 \cdot 5$이고 $36^3 = 46656 = 8 + 136 \cdot 7^3$이므로 $36$이 그 세제곱근의 어림입니다.
:::

:::counterexample[정의역 전체에서 exp₂ 와 log₂ 를 이어 쓰면 돌아오지 않는 수]
$u = -1$이면 $\log_2(-1) = 0$이고 $\exp_2(0) = 1$입니다. $\exp_2(\log_2(-1)) = 1 \ne -1$이므로 (2)의 (ii)는 $u \in 1 + 2\widehat{\mathbb{Z}}_2$로 넓힐 수 없습니다. $u = 3$에서도 $\exp_2(\log_2(3)) = -3$입니다. $-3 \in 1 + 4\widehat{\mathbb{Z}}_2$이고 $\log_2(3) = \log_2(-3)$이기 때문입니다.
:::

## 확인 질문

:::check[$p = 3$일 때 $w^9 = 1 + 27 = 28$인 $w \in 1 + 3\widehat{\mathbb{Z}}_3$이 있습니까? $w^9 = 10$은 어떻습니까?]
$m = 9$이면 $9 \cdot 3\widehat{\mathbb{Z}}_3 = 27\widehat{\mathbb{Z}}_3$이므로 (4)의 (iii)에 의해 $28$은 그런 $w$의 아홉제곱이고 $w$는 하나뿐입니다. $10 - 1 = 9$는 $27$의 배수가 아니므로 $10$은 아홉제곱이 아닙니다.
:::

:::check[$1 + p\widehat{\mathbb{Z}}_p$가 $p$진 정수의 덧셈군과 동형인 것은 어떤 $p$에서입니까?]
$p$가 홀수이면 (5)의 (i)과 (4)의 (i)에 의해 동형입니다. $p = 2$이면 $1 + 2\widehat{\mathbb{Z}}_2$에 $(-1)^2 = 1$인 $-1 \ne 1$이 있습니다. 덧셈군 $\widehat{\mathbb{Z}}_2$에는 $2s = 0$인 $s$가 $0$뿐이고, 동형은 이런 성질을 보존하므로 두 군은 동형이 아닙니다.
:::
