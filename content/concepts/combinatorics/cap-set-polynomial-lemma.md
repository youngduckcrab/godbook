---
title: 캡 집합의 다항식 보조정리
title_en: Polynomial Lemma for Cap Sets
aliases: [크루트–레브–파흐 보조정리, 크루트-레브-파흐 보조정리, Croot–Lev–Pach lemma, CLP lemma]
kind: lemma
field: combinatorics
msc: ["11T06", "11B30", "05D05"]
level: undergrad
summary: 세 원소의 체 위에서 변수마다 차수가 2 이하이고 전체 차수가 d 이하인 다항식 P 가 A 의 서로 다른 두 원소의 합에서 모두 0 이면, P(2a) 가 0 이 아닌 A 의 원소 a 는 차수가 d/2 이하인 단항식의 개수의 두 배를 넘지 못한다. 이런 다항식의 공간의 차원도 센다.
requires: [exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, polynomials-vanishing-everywhere-in-several-variables, field, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, function-space-on-a-finite-set, number-of-elements-of-finite-vector-space, number-of-functions, power-in-a-group, integral-domain, finite-integral-domain-is-a-field, subset-of-finite-set, mathematical-induction]
proof: full
sources:
  - ref: ellenberg-gijswijt-cap-sets
    loc: "Proposition 2 와 그 증명, p. 2; 그 앞의 M_n, S_n 의 정의, p. 1 과 S_n^d, m_d 의 정의, p. 2"
    checked: original
    note: "임의의 유한체 위에서 합이 0 인 세 계수 α, β, γ 에 대하여 증명한다. 여기서는 원소가 셋인 체와 α = β = 1, γ = −2 인 경우만 적는다. 출처는 성분이 P(αa + βb) 인 행렬을 두 행렬의 합으로 써서 계수를 누르고, 여기서는 같은 식을 함수 공간의 선형사상으로 읽어 상의 차원을 누른다. (1)의 평가 사상은 출처가 단항식의 공간에서 함수 공간으로의 동형사상으로 적은 것이다."
  - ref: ellenberg-gijswijt-cap-sets
    loc: "Theorem 4 의 증명, p. 3"
    checked: original
    note: "차수가 d 보다 큰 단항식과 차수가 (q − 1)n − d 보다 작은 단항식이 일대일로 대응한다고 적는다. (1)의 마지막 등식이 q = 3 인 경우이다."
  - ref: zhang-roth-type-theorems
    loc: "4.3절, Lemma 4.16, p. 12"
    checked: original
    note: "엘런버그와 헤이스베이트의 Proposition 2 를 같은 꼴로 옮겨 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$이 자연수이고 $F = \mathbb{Z}_3$이라 하자. $F$는 [[field|체]]이다. 지수 벡터 $\alpha$와 전체 차수 $|\alpha|$는 [[exponent-vectors|지수 벡터]], 다항식환 $F[X_1, \dots, X_n]$과 받침 $\operatorname{supp} P$, 단항식 $X^\alpha$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]], 대입한 값 $P(a)$와 $a^\alpha$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]], 함수의 공간 $F^X$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], 정수배 $2 \cdot a$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이다.

$E_n = \{0, 1, 2\}^n$을 모든 성분이 $2$ 이하인 길이 $n$의 지수 벡터 전체의 집합이라 하자. 실수 $t$와 정수 $d \ge 0$에 대하여
$$
\begin{aligned}
\mathrm{m}_n(t) &= |\{\alpha \in E_n : |\alpha| \le t\}|, \\
\mathrm{S}_n(d) &= \{P \in F[X_1, \dots, X_n] : \\
&\qquad \operatorname{supp} P \subseteq E_n \text{이고 모든} \\
&\qquad \alpha \in \operatorname{supp} P \text{에서 } |\alpha| \le d\}
\end{aligned}
$$
로 둔다. $\mathrm{S}_n(d)$는 변수마다 차수가 $2$ 이하이고 전체 차수가 $d$ 이하인 다항식과 영다항식으로 이루어진다.

1. (차원) $\mathrm{S}_n(d)$는 $F$ 위의 $\mathrm{m}_n(d)$차원 [[vector-space-over-a-field|벡터공간]]이다. $P \in \mathrm{S}_n(d)$를 $a \in F^n$에서의 값이 $P(a)$인 함수로 보내는 함수 $\mathrm{S}_n(d) \to F^{F^n}$은 단사인 선형사상이고, $d \ge 2n$이면 동형사상이다. 또
   $$
   \begin{aligned}
   &3^n - \mathrm{m}_n(d) \\
   &\quad = |\{\alpha \in E_n : |\alpha| > d\}| \\
   &\quad = |\{\alpha \in E_n : |\alpha| < 2n - d\}|
   \end{aligned}
   $$
   이다.
2. (다항식 보조정리) $A \subseteq F^n$이고 $P \in \mathrm{S}_n(d)$라 하자. $a \ne b$인 모든 $a, b \in A$에서 $P(a + b) = 0$이면
   $$
   |\{a \in A : P(2 \cdot a) \ne 0\}| \le 2\,\mathrm{m}_n\Bigl(\frac{d}{2}\Bigr)
   $$
   이다.
:::

:::english
Let $n$ be a positive integer and $F = \mathbb{Z}_3$. Let $E_n = \{0, 1, 2\}^n$ be the set of exponent vectors of length $n$ all of whose entries are at most $2$. For a real number $t$ and an integer $d \ge 0$ let $\mathrm{m}_n(t)$ be the number of $\alpha \in E_n$ with $|\alpha| \le t$, and let $\mathrm{S}_n(d)$ be the set of polynomials $P \in F[X_1, \dots, X_n]$ all of whose exponent vectors lie in $E_n$ and have total degree at most $d$.

1. (Dimension) $\mathrm{S}_n(d)$ is a vector space over $F$ of dimension $\mathrm{m}_n(d)$. Sending $P$ to the function $a \in F^n$, value $P(a)$, is an injective linear map $\mathrm{S}_n(d) \to F^{F^n}$, and an isomorphism if $d \ge 2n$. Moreover
   $$
   \begin{aligned}
   &3^n - \mathrm{m}_n(d) \\
   &\quad = |\{\alpha \in E_n : |\alpha| > d\}| \\
   &\quad = |\{\alpha \in E_n : |\alpha| < 2n - d\}|.
   \end{aligned}
   $$
2. (Polynomial lemma) Let $A \subseteq F^n$ and $P \in \mathrm{S}_n(d)$. If $P(a + b) = 0$ for all $a, b \in A$ with $a \ne b$, then
   $$
   |\{a \in A : P(2 \cdot a) \ne 0\}| \le 2\,\mathrm{m}_n\Bigl(\frac{d}{2}\Bigr).
   $$
:::

## 직관

$A$의 원소로 행과 열의 번호를 붙이고 $(a, b)$ 자리에 $P(a + b)$를 적은 표를 떠올려 봅시다. 가정은 대각선 밖이 모두 $0$이라는 말입니다. 대각선에는 $P(2 \cdot a)$가 놓입니다. 대각선에 $0$이 아닌 수가 많으면 이 표는 복잡합니다. 행들이 서로 다른 방향을 가리켜 한꺼번에 몇 개의 행으로 나타낼 수 없습니다.

한편 $P(x + y)$는 차수가 낮은 다항식이라서 표가 단순해야 합니다. $P(x + y)$를 전개하면 $x$의 단항식과 $y$의 단항식을 곱한 것들의 합이 되는데, 두 차수의 합이 $d$ 이하이므로 둘 가운데 하나는 차수가 $d/2$ 이하입니다. 차수가 $d/2$ 이하인 단항식은 $\mathrm{m}_n(d/2)$개뿐이니, 표는 "$x$의 낮은 단항식 하나에 $y$의 함수 하나를 곱한 것"과 그 반대꼴을 합해 $2\,\mathrm{m}_n(d/2)$개로 만들어집니다.

복잡함이 단순함을 넘을 수 없으므로 부등식이 나옵니다. 증명은 표를 선형사상으로 보고 복잡함을 상의 차원으로 잽니다.

## 증명

:::idea
$P(2 \cdot a) \ne 0$인 $a$ 전체를 $B$라 하고, $f \in F^B$를 $a$에서의 값이 $\sum_{b \in B} P(a + b)f(b)$인 함수로 보내는 선형사상을 본다. 이 사상은 단사인데, 그 상은 적은 수의 함수로 생성된다.
:::

:::hint
$(x + y)^\alpha$는 $\mu + \nu = \alpha$인 $x^\mu y^\nu$들의 일차결합이다. $|\alpha| \le d$이면 $|\mu|$와 $|\nu|$ 가운데 작은 쪽은 얼마 이하인가?
:::

:::hint
(1)의 단사는 변수마다 차수가 체의 원소의 개수보다 작은 다항식이 값으로 정해진다는 사실이다. 마지막 등식은 $\alpha$를 $k$번째 성분이 $2 - \alpha_k$인 벡터로 바꾸어 센다.
:::

:::proof
$F$는 체이고 따라서 정역이다([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3), [[integral-domain|정역]]).

**(1)** $E_n(d) = \{\alpha \in E_n : |\alpha| \le d\}$라 하자. 여러 변수의 다항식환의 (5)의 (ii)에 의해 $\mathrm{S}_n(d)$는 $\alpha \in E_n(d)$인 단항식 $X^\alpha$들의 일차결합 전체이고, 같은 항목의 (8)에 의해 이 단항식들은 일차독립이다. 따라서 $\mathrm{S}_n(d)$는 벡터공간이고 그 차원은 $|E_n(d)| = \mathrm{m}_n(d)$이다.

값을 취하는 사상이 선형인 것은 여러 변수의 대입 준동형의 (2)에서 나온다. $P, Q \in \mathrm{S}_n(d)$가 모든 $a \in F^n$에서 같은 값을 갖는다고 하자. 두 다항식은 각각 $0$이거나 변수마다 차수가 $2 < |F|$ 이하이므로, [[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (2)를 모든 $k$에서 $A_k = F$로 두고 쓰면 $P = Q$이다. $d \ge 2n$이면 $E_n(d) = E_n$이고 $|E_n| = 3^n$이므로([[number-of-functions|함수의 개수]]의 (3)) $\mathrm{S}_n(d)$의 차원은 $3^n = |F^n| = \dim_F F^{F^n}$이다([[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (2), 유한집합 위의 함수 공간의 (4)). 차원이 같은 공간 사이의 단사인 선형사상은 동형사상이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)).

첫 등식은 $E_n$에서 $E_n(d)$를 뺀 것을 센 것이다. $\alpha$를 $k$번째 성분이 $2 - \alpha_k$인 $\alpha^*$로 보내는 함수는 $E_n$에서 $E_n$으로의 전단사이고(두 번 하면 처음으로 돌아온다) $|\alpha^*| = 2n - |\alpha|$이다. $|\alpha| > d$인 것은 $|\alpha^*| < 2n - d$인 것과 같으므로 둘째 등식이 나온다.

**(2)** *전개.* 모든 $\alpha \in E_n$에 대하여, $\mu + \nu = \alpha$인 지수 벡터의 쌍 $(\mu, \nu)$마다 $c_{\mu, \nu} \in F$가 있어 모든 $x, y \in F^n$에서
$$
(x + y)^\alpha = \sum_{\mu + \nu = \alpha} c_{\mu, \nu}\,x^\mu y^\nu
$$
임을 $|\alpha|$에 관한 [[mathematical-induction|귀납법]]으로 보인다. $|\alpha| = 0$이면 양변이 $1$이 되게 $c_{\mathbf{0}, \mathbf{0}} = 1$로 둔다. $|\alpha| \ge 1$이면 [[exponent-vectors|지수 벡터]]의 (4)의 (iv)에 의해 $\alpha = \beta + \mathbf{u}_k$이고 $|\beta| = |\alpha| - 1$인 $k$와 $\beta \in E_n$이 있다. 대입 준동형의 (1)에 의해 $(x + y)^\alpha = (x + y)^\beta (x_k + y_k)$이고, $x^\mu y^\nu x_k = x^{\mu + \mathbf{u}_k} y^\nu$, $x^\mu y^\nu y_k = x^\mu y^{\nu + \mathbf{u}_k}$이다. $\beta$의 전개에 곱해 같은 쌍끼리 모으면 $\alpha$의 전개이다.

*두 묶음으로 나누기.* $L = \{\mu \in E_n : |\mu| \le \frac{d}{2}\}$라 하면 $|L| = \mathrm{m}_n\bigl(\frac{d}{2}\bigr)$이다. $P(x + y)$에 $\alpha \in \operatorname{supp} P$마다 위 전개를 넣자. 나타나는 쌍 $(\mu, \nu)$에서 $\mu + \nu = \alpha \in E_n$이므로 $\mu, \nu \in E_n$이고, $|\mu| + |\nu| = |\alpha| \le d$이므로 $\mu \in L$이거나 $\nu \in L$이다. $\mu \in L$인 항을 $\mu$로 묶고 나머지 항을 $\nu$로 묶으면, 함수 $g_\mu, h_\nu : F^n \to F$가 있어 모든 $x, y \in F^n$에서
$$
\begin{aligned}
P(x + y) &= \sum_{\mu \in L} x^\mu g_\mu(y) \\
&\qquad + \sum_{\nu \in L} h_\nu(x)\,y^\nu
\end{aligned}
$$
이다.

*선형사상.* $B = \{a \in A : P(2 \cdot a) \ne 0\}$이라 하고, $f \in F^B$와 $a \in B$에 대하여
$$
(Tf)(a) = \sum_{b \in B} P(a + b)\,f(b)
$$
로 두면 $T : F^B \to F^B$는 선형사상이다. $b \ne a$이면 $P(a + b) = 0$이므로 $(Tf)(a) = P(2 \cdot a)\,f(a)$이다. $P(2 \cdot a) \ne 0$이므로 $Tf = 0$이면 $f = 0$이고, $T$는 단사이다. 따라서 $\dim_F \operatorname{Ran} T = \dim_F F^B = |B|$이다([[rank-nullity-over-a-field|체 위의 차원 정리]]의 (4)의 (ii)). 한편 위 식에서
$$
\begin{aligned}
(Tf)(a) &= \sum_{\mu \in L} \Bigl( \sum_{b \in B} g_\mu(b) f(b) \Bigr) a^\mu \\
&\qquad + \sum_{\nu \in L} \Bigl( \sum_{b \in B} b^\nu f(b) \Bigr) h_\nu(a)
\end{aligned}
$$
이고 괄호 안은 $a$에 상관없는 $F$의 원소이다. 그러므로 $\operatorname{Ran} T$의 모든 원소는 $a$에서의 값이 $a^\mu$인 함수들($\mu \in L$)과 $h_\nu$를 $B$로 제한한 함수들($\nu \in L$), 모두 $2|L|$개의 일차결합이다. $\operatorname{Ran} T$는 이것들이 생성하는 공간의 부분공간이므로 [[dimension-over-a-field|체 위의 차원]]의 (5)에 의해 $|B| = \dim_F \operatorname{Ran} T \le 2|L|$이다.
:::

## 예시와 반례

:::example[n = 1 인 경우]
$E_1 = \{0, 1, 2\}$이고 $\mathrm{m}_1(0) = 1$, $\mathrm{m}_1(1) = 2$, $\mathrm{m}_1(2) = 3$입니다. $d = 1$이면 (2)의 상한은 $2\,\mathrm{m}_1\bigl(\frac12\bigr) = 2$입니다. $A = \{[0], [1]\}$이면 서로 다른 두 원소의 합은 $[1]$뿐이므로 $P = X_1 - 1$은 가정을 만족합니다. $P(2 \cdot [0]) = -1$이고 $P(2 \cdot [1]) = [1]$이므로 $P(2 \cdot a) \ne 0$인 원소가 $2$개이고, 상한과 같습니다.
:::

:::example[단항식의 개수]
$n = 3$이면 전체 차수가 $0, 1, 2, 3, 4, 5, 6$인 $\alpha \in E_3$은 차례로 $1, 3, 6, 7, 6, 3, 1$개입니다. 가운데를 축으로 대칭인 것이 (1)의 마지막 등식입니다. $d = 4$이면 $27 - \mathrm{m}_3(4) = 4 = 1 + 3$이고, 이것은 전체 차수가 $2$보다 작은 것의 개수입니다.
:::

:::counterexample[대각선 밖의 조건이 없을 때]
(2)에서 $P(a + b) = 0$이라는 가정을 빼면 결론은 거짓입니다. $n = 1$, $d = 0$, $A = F$에서 상수 다항식 $P = 1$을 잡으면 $P(2 \cdot a) \ne 0$인 $a$가 $3$개인데 $2\,\mathrm{m}_1(0) = 2$입니다. 표의 모든 자리가 $1$이어서 단순한 표가 대각선을 채운 것입니다.
:::

## 역사와 맥락

엘런버그와 헤이스베이트는 이 보조정리를 크루트, 레브, 파흐의 2016년 논문에 있는 보조정리를 조금 일반화한 것이라고 적습니다. 크루트, 레브, 파흐가 다룬 것은 $\mathbb{Z}_4$의 직곱에서 세 항 등차수열이 없는 집합입니다.

## 확인 질문

:::check[$d$가 홀수이면 $\mathrm{m}_n\bigl(\frac{d}{2}\bigr)$은 무엇을 센 수인가요?]
$|\alpha|$가 정수이므로 $|\alpha| \le \frac{d}{2}$는 $|\alpha| \le \frac{d - 1}{2}$과 같습니다. $d = 3$이면 전체 차수가 $1$ 이하인 $\alpha$의 개수 $n + 1$입니다.
:::

:::check[$A$가 공집합이거나 원소가 하나이면 (2)는 무엇을 말하나요?]
서로 다른 두 원소가 없으므로 가정은 저절로 성립합니다. 왼쪽은 $0$이거나 $1$ 이하이고, 오른쪽은 $\alpha = \mathbf{0}$이 늘 세어지므로 $2$ 이상입니다. 부등식은 언제나 성립합니다.
:::
