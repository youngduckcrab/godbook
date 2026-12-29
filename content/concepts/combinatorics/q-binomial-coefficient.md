---
title: q-이항계수
title_en: q-binomial coefficient
aliases: [가우스 이항계수, 가우스 다항식, 상자에 드는 분할, q-binomial coefficient, Gaussian binomial coefficient, Gaussian polynomial]
kind: definition
field: combinatorics
msc: ["05A30", "05A17", "11P81"]
level: undergrad
summary: 항이 k 개 이하이고 가장 큰 항이 n − k 이하인 분할을 크기에 따라 세는 다항식이 q-이항계수이다. 다항식의 q 에 가환환의 원소를 넣은 값을 정하고, 대칭, 차수, 계수의 앞뒤 대칭, 작은 차수의 계수가 분할의 개수와 같다는 것을 증명한다.
requires: [injective-surjective-bijective, subset-of-finite-set, number-of-functions, well-ordering-principle, even-and-odd, integer-partition, young-diagram, ring-basic-properties, ring-homomorphism, ring-examples, laws-of-exponents, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, formal-power-series, integers-modulo-n]
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.4.2. Definition, Definition 4.4.3, Remark 4.4.5, Example 4.4.6, pp. 245–246; 4.4.3. Basic properties, Propositions 4.4.9–4.4.10, p. 253, Convention 4.4.11, p. 254, Proposition 4.4.18, p. 259; A.3.4. q-binomial coefficients, Exercises A.3.4.1, A.3.4.3, p. 552, Exercise A.3.4.4, pp. 553–554; 4.4.6. Limits of q-binomial coefficients, p. 270"
    checked: original
    note: "출처 Definition 4.4.3 은 가장 큰 항이 n − k 이하이고 길이가 k 이하인 분할 λ 에 걸친 q^{|λ|} 의 합으로 정의하고, 아무 환의 원소 a 를 q 에 넣은 값을 아래첨자 a 로 쓴다. 이 항목의 정의와 같다. 출처는 다항식 자신에도 아래첨자 q 를 붙이고, 이 항목은 붙이지 않는다. (2)는 Propositions 4.4.9, 4.4.10 과 Example 4.4.6 (b), (3)은 Proposition 4.4.18, (4)는 Exercise A.3.4.3 의 (a), (b)이다. 출처는 Proposition 4.4.10 과 4.4.18 의 증명을 Exercise A.3.4.1 의 (a), (e)로 남긴다. (5)의 다항식과 여섯 분할의 목록은 Example 4.4.6 (a)에 있다. Remark 4.4.5 와 Exercise A.3.4.4 는 n 이 음수인 경우로 넓히는 것을 다룬다. 이 항목은 n ≥ 0 만 다룬다. 예시 '세로 두 칸, 가로 네 칸인 상자의 분할 세기'의 다항식은 270쪽의 목록에 있다."
  - ref: afp-partitions-and-q-series
    loc: "qbinomial_0_left, Combinatorial_Q_Analogues/Q_Analogues.thy:528; qbinomial_symmetric, 같은 파일:603; coeff_0_gauss_poly, 같은 파일:768; degree_gauss_poly, 같은 파일:814"
    checked: original
    note: "형식 증명은 체의 원소 q 에서의 값 qbinomial q n k 를 점화식으로 정의하고, 다항식 gauss_poly n k 를 따로 둔다. 528 행은 확인 질문 'q 자리에 0을 넣으면 값은 얼마인가?'의 답과 같은 등식이고, 768 행은 (4)에서 상수항이 1 이라는 것, 814 행은 (4)의 차수이다. 603 행은 (3)을 |q| ≠ 1 인 q 에서 적은 것이다."
  - ref: etingof-lie-groups
    loc: "47.1. Grassmannians, p. 245, Proposition 47.1, p. 246"
    checked: original
    note: "영 그림이 m × n 직사각형에 드는 분할을 칸의 개수로 나누어 센 다항식을 Gaussian binomial coefficients 라 부른다. 이 항목의 정의와 같은 다항식이다. 출처는 이것을 그라스만 다양체의 베티 수로 얻는다."
  - ref: gasper-q-series-lecture-notes
    loc: "1.3 Related formulas, (1.3.4), p. 6"
    checked: original
    note: "출처는 q-이항계수를 (q; q)_n 의 몫으로 정의한다. 이 항목의 정의와 같다는 것은 q-이항계수의 곱셈 공식의 (3)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 $0$ 이상인 정수, $k$는 정수이다. 수의 분할 $\lambda$, 항 $\lambda_i$($i > \ell(\lambda)$이면 $0$), 길이 $\ell(\lambda)$, 크기 $|\lambda|$, 빈 분할 $\emptyset$은 [[integer-partition|수의 분할과 합성열]]의 것이다. $\mathbb{Z}[q]$는 환 $\mathbb{Z}$([[ring-examples|환의 예]]) 위의 [[polynomial-ring|다항식환]]이고, 이 강의에서는 그 부정원을 $q$로 쓴다. 계수 $\operatorname{coef}_m$도 그 항목의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, 거듭제곱($a^0 = 1$)은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다.

**상자에 드는 분할.** 정수 $a$, $b$에 대하여
$$
\begin{aligned}
&\operatorname{Part}(a, b) = \{\lambda : \lambda\text{는 수의 분할}, \\
&\qquad \ell(\lambda) \le a,\ \lambda_1 \le b\}
\end{aligned}
$$
로 쓰고, 그 원소를 $a \times b$ 상자에 드는 분할이라 한다. $a < 0$이거나 $b < 0$이면 이 집합은 공집합이다. $\operatorname{Part}(a, b)$는 유한집합이다.

**q-이항계수.** 다항식
$$
\genfrac{[}{]}{0pt}{}{n}{k} = \sum_{\lambda \in \operatorname{Part}(k, n-k)} q^{|\lambda|} \in \mathbb{Z}[q]
$$
을 **q-이항계수**(q-binomial coefficient)라 한다.

**값.** $S$가 단위원을 갖는 가환환이고 $Q \in S$일 때
$$
\genfrac{[}{]}{0pt}{}{n}{k}_{Q} = \sum_{\lambda \in \operatorname{Part}(k, n-k)} Q^{|\lambda|} \in S
$$
로 쓰고, $\genfrac{[}{]}{0pt}{}{n}{k}$의 $Q$에서의 **값**이라 한다.

다음이 성립한다. 아래에서 $S$는 단위원을 갖는 가환환이고 $Q \in S$이다.

1. (계수와 값)
   - (i) $0$ 이상인 모든 정수 $m$에서 $\operatorname{coef}_m\bigl(\genfrac{[}{]}{0pt}{}{n}{k}\bigr)$은 $|\lambda| = m$인 $\lambda \in \operatorname{Part}(k, n - k)$의 개수이다.
   - (ii) $1$을 $1$로, $q$를 $Q$로 보내는 환 준동형 $\theta_Q : \mathbb{Z}[q] \to S$가 정확히 하나 있고, $\genfrac{[}{]}{0pt}{}{n}{k}_{Q} = \theta_Q\bigl(\genfrac{[}{]}{0pt}{}{n}{k}\bigr)$이다. 따라서 q-이항계수, $q$, 정수의 합과 곱으로 쓴 $\mathbb{Z}[q]$의 등식은, q-이항계수를 $Q$에서의 값으로, $q$를 $Q$로, 정수 $c$를 $c \cdot 1$로 바꾸어도 $S$에서 성립한다.
   - (iii) $S'$이 단위원을 갖는 가환환이고 $\varphi : S \to S'$이 $1$을 $1$로 보내는 환 준동형이면 $\varphi\bigl(\genfrac{[}{]}{0pt}{}{n}{k}_{Q}\bigr) = \genfrac{[}{]}{0pt}{}{n}{k}_{\varphi(Q)}$이다.
   - (iv) $S = \mathbb{Z}[q]$, $Q = q$이면 $\genfrac{[}{]}{0pt}{}{n}{k}_{q} = \genfrac{[}{]}{0pt}{}{n}{k}$이다. $R$이 단위원을 갖는 가환환이고 $S$가 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]] $R[[{q}]]$이면, $\genfrac{[}{]}{0pt}{}{n}{k}_{q}$는 $m$차 계수가 $\operatorname{coef}_m\bigl(\genfrac{[}{]}{0pt}{}{n}{k}\bigr) \cdot 1$인 원소이다.
2. (끝의 값) $k < 0$이거나 $k > n$이면 $\genfrac{[}{]}{0pt}{}{n}{k} = 0$이다. $\genfrac{[}{]}{0pt}{}{n}{0} = \genfrac{[}{]}{0pt}{}{n}{n} = 1$이고, $n \ge 1$이면 $\genfrac{[}{]}{0pt}{}{n}{1} = \sum_{m=0}^{n-1} q^m$이다.
3. (대칭) $\genfrac{[}{]}{0pt}{}{n}{k} = \genfrac{[}{]}{0pt}{}{n}{n-k}$이다.
4. (차수와 앞뒤 대칭) $0 \le k \le n$이고 $d = k(n - k)$라 하자. $\genfrac{[}{]}{0pt}{}{n}{k}$는 차수가 $d$인 모닉 다항식이고, $0 \le m \le d$인 모든 정수 $m$에서 $m$차 계수와 $d - m$차 계수가 같다. 특히 상수항은 $1$이다.
5. ($n = 4$, $k = 2$) $\genfrac{[}{]}{0pt}{}{4}{2} = 1 + q + 2q^2 + q^3 + q^4$이다.
6. (작은 차수의 계수) $0 \le k \le n$이고 $m$이 $0$ 이상인 정수라 하자.
   - (i) $m \le n - k$이면 $\operatorname{coef}_m\bigl(\genfrac{[}{]}{0pt}{}{n}{k}\bigr)$은 길이가 $k$ 이하인 $m$의 분할의 개수이다.
   - (ii) $m \le k$이면 $\operatorname{coef}_m\bigl(\genfrac{[}{]}{0pt}{}{n}{k}\bigr)$은 $\lambda_1 \le n - k$인 $m$의 분할의 개수이다.
   - (iii) $m \le k$이고 $m \le n - k$이면 $\operatorname{coef}_m\bigl(\genfrac{[}{]}{0pt}{}{n}{k}\bigr)$은 $m$의 분할 전체의 개수이다.

증명에서 정수의 계산과 부등식에 관하여 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Let $n$ be an integer with $n \ge 0$ and let $k$ be an integer. Integer partitions $\lambda$, parts $\lambda_i$ (equal to $0$ for $i > \ell(\lambda)$), the length $\ell(\lambda)$, the size $|\lambda|$ and the empty partition $\emptyset$ are as in the entry on integer partitions. $\mathbb{Z}[q]$ is the polynomial ring over the ring $\mathbb{Z}$; in this course its indeterminate is written $q$. The coefficients $\operatorname{coef}_m$ are as in the entry on polynomial rings. Sums over finite sets are as in the entry on sums over a finite set with values in an abelian group, and powers (with $a^0 = 1$) are as in the entry on finite products in a commutative ring.

**Partitions in a box.** For integers $a$, $b$ we write
$$
\begin{aligned}
&\operatorname{Part}(a, b) = \{\lambda : \\
&\qquad \lambda\text{ is an integer partition}, \\
&\qquad \ell(\lambda) \le a,\ \lambda_1 \le b\},
\end{aligned}
$$
and call its elements the partitions that fit in an $a \times b$ box. If $a < 0$ or $b < 0$, this set is empty. $\operatorname{Part}(a, b)$ is a finite set.

**q-binomial coefficients.** The polynomial
$$
\genfrac{[}{]}{0pt}{}{n}{k} = \sum_{\lambda \in \operatorname{Part}(k, n-k)} q^{|\lambda|} \in \mathbb{Z}[q]
$$
is called a **q-binomial coefficient**.

**Values.** If $S$ is a commutative ring with identity and $Q \in S$, we write
$$
\genfrac{[}{]}{0pt}{}{n}{k}_{Q} = \sum_{\lambda \in \operatorname{Part}(k, n-k)} Q^{|\lambda|} \in S
$$
and call it the **value** of $\genfrac{[}{]}{0pt}{}{n}{k}$ at $Q$.

The following hold. Here $S$ is a commutative ring with identity and $Q \in S$.

1. (Coefficients and values)
   - (i) For every integer $m \ge 0$, $\operatorname{coef}_m\bigl(\genfrac{[}{]}{0pt}{}{n}{k}\bigr)$ is the number of $\lambda \in \operatorname{Part}(k, n - k)$ with $|\lambda| = m$.
   - (ii) There is exactly one ring homomorphism $\theta_Q : \mathbb{Z}[q] \to S$ sending $1$ to $1$ and $q$ to $Q$, and $\genfrac{[}{]}{0pt}{}{n}{k}_{Q} = \theta_Q\bigl(\genfrac{[}{]}{0pt}{}{n}{k}\bigr)$. Hence an identity in $\mathbb{Z}[q]$ written with sums and products of q-binomial coefficients, $q$ and integers stays true in $S$ when the q-binomial coefficients are replaced by their values at $Q$, $q$ by $Q$, and each integer $c$ by $c \cdot 1$.
   - (iii) If $S'$ is a commutative ring with identity and $\varphi : S \to S'$ is a ring homomorphism sending $1$ to $1$, then $\varphi\bigl(\genfrac{[}{]}{0pt}{}{n}{k}_{Q}\bigr) = \genfrac{[}{]}{0pt}{}{n}{k}_{\varphi(Q)}$.
   - (iv) If $S = \mathbb{Z}[q]$ and $Q = q$, then $\genfrac{[}{]}{0pt}{}{n}{k}_{q} = \genfrac{[}{]}{0pt}{}{n}{k}$. If $R$ is a commutative ring with identity and $S$ is the ring $R[[{q}]]$ of formal power series with indeterminate written $q$, then $\genfrac{[}{]}{0pt}{}{n}{k}_{q}$ is the element whose coefficient of degree $m$ is $\operatorname{coef}_m\bigl(\genfrac{[}{]}{0pt}{}{n}{k}\bigr) \cdot 1$.
2. (Values at the ends) If $k < 0$ or $k > n$, then $\genfrac{[}{]}{0pt}{}{n}{k} = 0$. We have $\genfrac{[}{]}{0pt}{}{n}{0} = \genfrac{[}{]}{0pt}{}{n}{n} = 1$, and $\genfrac{[}{]}{0pt}{}{n}{1} = \sum_{m=0}^{n-1} q^m$ if $n \ge 1$.
3. (Symmetry) $\genfrac{[}{]}{0pt}{}{n}{k} = \genfrac{[}{]}{0pt}{}{n}{n-k}$.
4. (Degree and palindromic coefficients) Let $0 \le k \le n$ and $d = k(n - k)$. Then $\genfrac{[}{]}{0pt}{}{n}{k}$ is a monic polynomial of degree $d$, and for every integer $m$ with $0 \le m \le d$ its coefficients of degree $m$ and $d - m$ are equal. In particular its constant term is $1$.
5. ($n = 4$, $k = 2$) $\genfrac{[}{]}{0pt}{}{4}{2} = 1 + q + 2q^2 + q^3 + q^4$.
6. (Coefficients of small degree) Let $0 \le k \le n$ and let $m \ge 0$ be an integer.
   - (i) If $m \le n - k$, then $\operatorname{coef}_m\bigl(\genfrac{[}{]}{0pt}{}{n}{k}\bigr)$ is the number of partitions of $m$ of length at most $k$.
   - (ii) If $m \le k$, then $\operatorname{coef}_m\bigl(\genfrac{[}{]}{0pt}{}{n}{k}\bigr)$ is the number of partitions of $m$ with $\lambda_1 \le n - k$.
   - (iii) If $m \le k$ and $m \le n - k$, then $\operatorname{coef}_m\bigl(\genfrac{[}{]}{0pt}{}{n}{k}\bigr)$ is the number of all partitions of $m$.

For computations and inequalities with integers, the proof uses the rules of computation accepted in the statement of the well-ordering principle and the facts accepted in the entry on even and odd numbers.
:::

## 직관

가로 $n - k$칸, 세로 $k$칸인 상자를 생각합니다. 그 안에 왼쪽 위로 붙여 넣을 수 있는 영 그림을 모두 모으고, 칸이 $m$개인 그림마다 $q^m$을 하나씩 적어 더한 것이 q-이항계수입니다. 그림을 그냥 세는 대신 크기별로 나누어 세고, 그 결과를 다항식 하나에 담은 것입니다. $q$ 자리에 $1$을 넣으면 크기를 구별하지 않게 되어 그림의 개수만 남습니다.

상자의 가로와 세로를 바꾸면 그림도 뒤집힙니다. 뒤집어도 칸의 수는 그대로여서 (3)의 대칭이 나옵니다. 상자에서 그림을 뺀 나머지를 반 바퀴 돌리면 역시 상자에 드는 그림이 되고, 칸의 수는 $m$에서 $k(n - k) - m$으로 바뀝니다. 이것이 (4)의 앞뒤 대칭입니다.

(6)은 상자가 충분히 크면 벽이 느껴지지 않는다는 말입니다. 칸이 $m$개뿐인 그림은 가로로도 세로로도 $m$칸을 넘지 못하므로, 상자의 두 변이 모두 $m$ 이상이면 $m$의 분할이 빠짐없이 들어갑니다.

아래첨자를 붙인 값은 다항식의 $q$ 자리에 다른 것을 넣은 결과입니다. $\mathbb{Z}[q]$에서 등식을 한 번 증명해 두면 (1)의 (ii)에 의해 정수든 유한체의 원소의 개수든 형식적 멱급수든 넣어서 쓸 수 있습니다. 다만 $\mathbb{Z}[q]$의 등식을 옮기는 것이므로, 나누기나 음의 지수가 든 식은 먼저 곱과 합의 꼴로 바꾸어야 합니다.

## 증명

:::idea
q-이항계수는 유한집합 위의 합이므로, 다항식의 성질은 그 집합의 전단사로 옮겨진다. 대칭은 켤레 분할, 앞뒤 대칭은 상자 안에서 여집합을 돌린 분할이 준다. 값에 관한 성질은 대입이 환 준동형이라는 것에서 나온다.
:::

:::hint
$\lambda \in \operatorname{Part}(k, n - k)$의 켤레 분할은 어떤 상자에 드는가?
:::

:::hint
(4)에서 $1 \le i \le k$인 $i$마다 $(n - k) - \lambda_{k+1-i}$를 늘어놓아 본다. 이 수들은 줄어드는가?
:::

:::proof
**$\operatorname{Part}(a, b)$에 관한 것.** 길이와 항은 $0$ 이상이므로 $a < 0$이거나 $b < 0$이면 이 집합은 공집합이다. $a, b \ge 0$이라 하자. $\lambda \in \operatorname{Part}(a, b)$이면 [[integer-partition|수의 분할과 합성열]]의 (2)에 의해 $1 \le i \le a$에서 $0 \le \lambda_i \le \lambda_1 \le b$이고, $\lambda$는 열 $(\lambda_1, \dots, \lambda_a)$로 정해지며, $|\lambda| = \sum_{i=1}^{a} \lambda_i$이다. 거꾸로 $b \ge a_1 \ge \cdots \ge a_a \ge 0$인 정수의 열은 $i > a$에서 $a_i = 0$으로 두면 같은 항목의 (2)에 의해 $\operatorname{Part}(a, b)$의 원소 하나를 정한다. $\{0, \dots, b\}$의 원소의 길이 $a$인 열은 유한 개이므로([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)) $\operatorname{Part}(a, b)$는 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)).

**(1)의 증명.** (i) 다항식환의 (4)의 (iii)에 의해 $\operatorname{coef}_m(q^{|\lambda|})$는 $|\lambda| = m$이면 $1$, 아니면 $0$이다. $\operatorname{coef}_m$은 덧셈군의 준동형이므로(다항식환의 (2)) 유한집합 위의 합의 (5)의 (i), (7)의 (iii), (4)의 (iii)에 의해 $\operatorname{coef}_m\bigl(\genfrac{[}{]}{0pt}{}{n}{k}\bigr)$은 $|\lambda| = m$인 $\lambda$의 개수이다.

(ii) 정수 $c$에 $c \cdot 1 \in S$를 대응시키는 함수 $\mathbb{Z} \to S$는 [[laws-of-exponents|지수법칙]]의 (6)과 [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 [[ring-homomorphism|환 준동형]]이고 $1$을 $1$로 보낸다. [[evaluation-homomorphism|대입 준동형]]의 (6)을 이 준동형과 $Q$에 쓰면 $1$을 $1$로, $q$를 $Q$로 보내는 환 준동형 $\theta_Q$를 얻는다. 그런 준동형은 상수 다항식 $c = c \cdot 1$을 $c \cdot 1_S$로 보내므로(환 준동형의 (1)) 대입 준동형의 (7)에 의해 하나뿐이다. $\theta_Q$는 유한집합 위의 합과 거듭제곱을 지키므로(유한집합 위의 합의 (5)의 (i), 가환환의 유한 곱의 (9)) $\theta_Q\bigl(\genfrac{[}{]}{0pt}{}{n}{k}\bigr) = \sum_{\lambda} Q^{|\lambda|} = \genfrac{[}{]}{0pt}{}{n}{k}_{Q}$이다. $\mathbb{Z}[q]$의 등식의 양쪽에 $\theta_Q$를 쓰면 마지막 문장을 얻는다.

(iii) 같은 두 성질에 의해 $\varphi\bigl(\sum_{\lambda} Q^{|\lambda|}\bigr) = \sum_{\lambda} \varphi(Q)^{|\lambda|}$이다.

(iv) 첫 문장은 정의이다. 둘째 문장은 (i)과 같은 셈이다. $R[[{q}]]$에서도 $q^j$의 계수는 $j$차에서 $1$이고 나머지에서 $0$이며, 계수를 취하는 함수는 덧셈군의 준동형이다(형식적 멱급수환의 (2), (3)).

**(2)의 증명.** $k < 0$이거나 $n - k < 0$이면 $\operatorname{Part}(k, n - k) = \emptyset$이므로 합은 $0$이다. $k = 0$이면 길이가 $0$인 분할은 $\emptyset$뿐이고, $k = n$이면 $\lambda_1 \le 0$인 분할은 $\emptyset$뿐이다. 두 경우 모두 합은 $q^0 = 1$이다. $n \ge 1$, $k = 1$이면 $\operatorname{Part}(1, n - 1)$의 원소는 $\lambda_1 = m$($0 \le m \le n - 1$)으로 정해지는 분할이고 그 크기는 $m$이다.

**(3)의 증명.** $\lambda$에 켤레 분할 $\lambda'$을 대응시키면 [[young-diagram|영 그림과 켤레 분할]]의 (3)에 의해 $\ell(\lambda') = \lambda_1$, $\lambda'_1 = \ell(\lambda)$, $|\lambda'| = |\lambda|$, $(\lambda')' = \lambda$이다. 따라서 이 대응은 $\operatorname{Part}(k, n - k)$에서 $\operatorname{Part}(n - k, k)$로의 [[injective-surjective-bijective|전단사]]이고 크기를 지킨다. $k = n - (n - k)$이므로 유한집합 위의 합의 (3)에 의해 두 합은 같다.

**(4)의 증명.** $\lambda \in \operatorname{Part}(k, n - k)$이면 수의 분할과 합성열의 (1)에 의해 $|\lambda| = \sum_{i=1}^{k} \lambda_i \le k(n - k) = d$이다. $1 \le i \le k$에서 $\mu_i = (n - k) - \lambda_{k+1-i}$로 두면 $\lambda_{k+1-i} \le \lambda_{k-i}$($1 \le i < k$)이므로 $n - k \ge \mu_1 \ge \cdots \ge \mu_k \ge 0$이다. 첫 문단에 의해 이 수들을 처음 $k$개의 항으로 갖는 $\mu \in \operatorname{Part}(k, n - k)$가 하나 있고 $|\mu| = d - |\lambda|$이다. 같은 일을 $\mu$에 하면 $\lambda$로 돌아오므로, 이 대응은 $\operatorname{Part}(k, n - k)$에서 자신으로의 전단사이다. 따라서 (1)의 (i)에 의해 $0 \le m \le d$에서 $m$차 계수와 $d - m$차 계수가 같다. 크기가 $0$인 분할은 $\emptyset$ 하나이고 이것은 $\operatorname{Part}(k, n - k)$에 속하므로 상수항은 $1$이다. 그러므로 $d$차 계수도 $1$이고, $m > d$이면 $m$차 계수는 $0$이다. [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 차수는 $d$이고 최고차계수는 $1$이다.

**(5)의 증명.** $\operatorname{Part}(2, 2)$의 원소는 $2 \ge a_1 \ge a_2 \ge 0$인 정수의 쌍 $(a_1, a_2)$로 정해진다. 쌍은 $(0, 0)$, $(1, 0)$, $(2, 0)$, $(1, 1)$, $(2, 1)$, $(2, 2)$이고 크기는 차례로 $0$, $1$, $2$, $2$, $3$, $4$이다.

**(6)의 증명.** $\lambda$가 $m$의 분할이면 수의 분할과 합성열의 (3)에 의해 $\ell(\lambda) \le m$이고 $\lambda_1 \le m$이다. $m \le n - k$이면 조건 $\lambda_1 \le n - k$가, $m \le k$이면 조건 $\ell(\lambda) \le k$가 저절로 성립한다. (1)의 (i)에서 저절로 성립하는 조건을 빼면 (i)–(iii)을 얻는다.
:::

## 예시와 반례

:::example[세로 두 칸, 가로 네 칸인 상자의 분할 세기]
$\genfrac{[}{]}{0pt}{}{6}{2}$는 $\operatorname{Part}(2, 4)$의 분할을 셉니다. 크기별로 적으면 다음과 같습니다.
$$
\begin{array}{c|l}
m & \text{분할} \\ \hline
0 & \emptyset \\
1 & (1) \\
2 & (2),\ (1^2) \\
3 & (3),\ (2, 1) \\
4 & (4),\ (3, 1),\ (2^2) \\
5 & (4, 1),\ (3, 2) \\
6 & (4, 2),\ (3^2) \\
7 & (4, 3) \\
8 & (4^2)
\end{array}
$$
따라서
$$
\begin{aligned}
\genfrac{[}{]}{0pt}{}{6}{2} &= 1 + q + 2q^2 + 2q^3 + 3q^4 \\
&\quad + 2q^5 + 2q^6 + q^7 + q^8
\end{aligned}
$$
입니다. 차수는 $2 \cdot 4 = 8$이고 계수 $1, 1, 2, 2, 3, 2, 2, 1, 1$은 앞뒤로 같습니다. $4$의 분할은 다섯 개이지만 $(2, 1^2)$과 $(1^4)$은 길이가 $2$보다 커서 들지 못합니다. (6)의 (i)이 말하는 대로 $q^4$의 계수 $3$은 길이가 $2$ 이하인 $4$의 분할의 개수입니다.
:::

:::counterexample[값이 0인데 다항식은 0이 아닌 경우]
$\genfrac{[}{]}{0pt}{}{2}{1} = 1 + q$는 영다항식이 아닙니다. 그러나 [[integers-modulo-n|법 2의 정수]]의 환 $\mathbb{Z}_2$에서 $Q = [1]$이면 $\genfrac{[}{]}{0pt}{}{2}{1}_{Q} = [1] + [1] = [0]$입니다. 그러므로 (1)의 (ii)는 한 방향으로만 씁니다. $\mathbb{Z}[q]$의 등식은 값의 등식을 주지만, 어떤 환의 어떤 원소에서 값이 같다고 다항식이 같다고 할 수는 없습니다.
:::

## 확인 질문

:::check[상자가 $k \times n$이 아니라 $k \times (n - k)$인 까닭을 $q = 1$에서 보이면?]
$n = 3$, $k = 1$로 보겠습니다. $\operatorname{Part}(1, 2)$의 원소는 $\emptyset$, $(1)$, $(2)$의 셋이고, 원소 $3$개에서 하나를 고르는 방법의 수와 같습니다. $\operatorname{Part}(1, 3)$에는 $(3)$도 있어 넷입니다. 이것은 $\genfrac{[}{]}{0pt}{}{4}{1}$에 해당합니다.
:::

:::check[q 자리에 0을 넣으면 값은 얼마인가?]
$0^0 = 1$이고 $j \ge 1$이면 $0^j = 0$이므로 $\genfrac{[}{]}{0pt}{}{n}{k}_{0}$은 $\operatorname{Part}(k, n - k)$에 드는 크기 $0$인 분할의 몫만 남깁니다. $0 \le k \le n$이면 $\emptyset$ 하나가 있어 값은 $1$이고, 그 밖의 $k$에서는 $0$입니다. (4)의 상수항을 읽은 것과 같습니다.
:::
