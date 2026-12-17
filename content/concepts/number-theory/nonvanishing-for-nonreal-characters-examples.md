---
title: 실수값이 아닌 지표의 L(1, χ) 의 예
title_en: Examples of L(1, χ) for Non-real Characters
aliases: [법 7 의 디리클레 지표, "법 5, 7 의 실수값이 아닌 지표", "Dirichlet characters modulo 7 and their L(1, chi)"]
kind: proposition
field: number-theory
msc: ["11M20", "11A07"]
level: undergrad
summary: ζ = 1/2 + (√3/2)i 로 두고 법 7 의 디리클레 지표 여섯을 3 에서의 값 ζ^k 로 모두 구한다. 실수값 지표는 주 지표와 3 에서 −1 인 지표 둘이고, 나머지 넷은 켤레끼리 두 짝을 이룬다. 부분합 하나씩으로 법 7 의 주 지표가 아닌 다섯 지표에서 모두 L(1, χ) ≠ 0 임을 보이고, 짝의 L(1, χ) 는 서로 켤레이다. 실수값 지표 하나만 계산해도 실수값이 아닌 지표의 L(1, χ) ≠ 0 에 의해 Z_7 과 Z_5 가 공집합이 된다.
requires: [real-number-arithmetic, square-root-exists, absolute-value, floor-function, residues-modulo-n, integers-modulo-n, group-of-units-modulo-n, cyclic-subgroup, subset-of-finite-set, euler-phi-function, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, complex-finite-sum, roots-of-unity, characters-of-finite-abelian-groups, dirichlet-character, products-and-conjugates-of-dirichlet-characters, real-dirichlet-characters, dirichlet-characters-examples, dirichlet-l-value-at-one, dirichlet-l-values-examples, vanishing-l-values-at-most-one, nonvanishing-for-nonreal-characters]
proof: full
sources:
  - ref: dirichlet-1837-arithmetic-progressions
    loc: "§. 1, main.tex:89–167 (pp.2–3); §. 5, main.tex:650–664 (p.12)"
    checked: original
    note: "출처(main.tex:89–101, p.2)는 홀수인 소수 p 와 원시근 c 를 고정하고 c^γ ≡ n (mod p) 인 γ < p − 1 을 n 의 지수 γ_n 이라 하며, ω^{p−1} − 1 = 0 의 근 ω 마다 ω^{γ_n} 을 계수로 쓴다(main.tex:109–145). 이어서(main.tex:151–166, p.3) ω 의 p − 1 개 값을 알맞은 Ω 의 거듭제곱 Ω^0, …, Ω^{p−2} 로 쓰고 그에 따른 급수를 L_0, …, L_{p−2} 로 적으며, L_0 과 L_{(p−1)/2} 는 ω = 1, ω = −1 에 대응한다고 적는다. 이 항목의 e(n) 은 p = 7, c = 3 의 지수 γ_n 이고, η_k 는 Ω = ζ 일 때 L_k 의 계수 Ω^{kγ_n} 이며, η_3 이 ω = −1 의 경우이다. §. 5(main.tex:650–664, p.12)는 log L_0 + log L_{(p−1)/2} + log L_1 L_{p−2} + log L_2 L_{p−3} + ⋯ 로 L_m 과 L_{p−1−m} 을 짝짓는다. 이 항목의 (3)의 짝 η_k, η_{6−k} 가 그 짝이다."
  - ref: stein-elementary-number-theory
    loc: "2.5절 The Structure of (Z/pZ)*, SAGE Example 2.5.2, p.40"
    checked: original
    note: "출처의 SAGE Example 2.5.2(p.40)는 20 보다 작은 소수 p 마다 가장 작은 양의 원시근을 계산하고, p = 7 에서 3 을 내놓는다. 이 항목의 (2)의 증명에서 [3] 이 U(7) 을 생성한다는 것과 같은 사실이다."
  - ref: avigad-morris-dirichlet-character
    loc: "3.4절 Contemporary proofs of Dirichlet's theorem, main.tex:357–361 (p.19)"
    checked: original
    note: "출처(main.tex:357–361, p.19)는 디리클레 지표를 주 지표, 주 지표가 아니면서 값이 실수(0 이나 ±1)뿐인 것, 실수가 아닌 값을 하나라도 갖는 것의 세 부류로 나눈다. 이 항목의 η_0 은 첫째 부류, η_3 은 둘째 부류, η_1, η_2, η_4, η_5 는 셋째 부류이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 법 7 의 지표 부분합 T 와 |T|^2 를 다시 계산하고 Dirichlet 1837 의 5절과 6절을 번역본 원문으로 확인"
updated: 2026-12-17
---

:::statement
법 $q$의 디리클레 지표, $\mathfrak{X}_q$, 주 지표 $\chi_0$와 그 성질의 번호는 [[dirichlet-character|법 q 의 디리클레 지표]], 켤레 지표 $\overline{\chi}$는 [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]], 실수값 디리클레 지표와 실수값이 아닌 디리클레 지표는 [[real-dirichlet-characters|실수값 디리클레 지표]], 부분합 $T_\chi$와 $L(1, \chi)$는 [[dirichlet-l-value-at-one|L(1, χ)]], 집합 $Z_q$는 [[vanishing-l-values-at-most-one|L(1, χ) = 0 인 지표는 많아야 하나]]의 것이다. 제곱근 $\sqrt{3}$은 [[square-root-exists|제곱근의 존재]], 거듭제곱 $\zeta^k$는 [[power-of-a-complex-number|복소수의 거듭제곱]]의 것이고, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이다. 아래에서 정수 $n$이 "법 $7$로 $r$"이라는 것은 $n \equiv r \pmod 7$이라는 것이다.

**이 항목의 이름.**
$$
\zeta = \frac{1}{2} + \frac{\sqrt{3}}{2}\, i
$$
로 둔다. $7$의 배수가 아닌 정수 $n$에서 $e(n)$은 $n$이 법 $7$로 $1, 3, 2, 6, 4, 5$이면 차례로 $0, 1, 2, 3, 4, 5$인 정수이다. $k = 0, 1, \dots, 5$에서 함수 $\eta_k : \mathbb{Z} \to \mathbb{C}$를
$$
\eta_k(n) = \begin{cases} \zeta^{k e(n)} & (7 \nmid n), \\ 0 & (7 \mid n) \end{cases}
$$
로 정한다. $\zeta$, $e$, $\eta_k$는 이 항목 안의 이름이다.

다음이 성립한다.

1. ($\zeta$의 거듭제곱) $\zeta^2 = \zeta - 1$, $\zeta^3 = -1$, $\zeta^6 = 1$이다. $\zeta^0, \zeta^1, \dots, \zeta^5$는 차례로
   $$
   \begin{gathered}
   1, \quad \tfrac12 + \tfrac{\sqrt3}{2} i, \quad -\tfrac12 + \tfrac{\sqrt3}{2} i, \\
   -1, \quad -\tfrac12 - \tfrac{\sqrt3}{2} i, \quad \tfrac12 - \tfrac{\sqrt3}{2} i
   \end{gathered}
   $$
   이고 서로 다르다. $k = 1, \dots, 5$에서 $\overline{\zeta^k} = \zeta^{6 - k}$이다.
2. (법 $7$의 지표) $k = 0, 1, \dots, 5$에서 $\eta_k \in \mathfrak{X}_7$이고 $\eta_k(3) = \zeta^k$이다. $\eta_0, \dots, \eta_5$는 서로 다르고 $\mathfrak{X}_7 = \{\eta_0, \eta_1, \dots, \eta_5\}$이며, $\eta_0 = \chi_0$이다. 모든 정수 $m$, $n$에서 $\eta_k(mn) = \eta_k(m)\eta_k(n)$이다.
3. (실수값과 켤레) $\eta_0$와 $\eta_3$은 실수값 디리클레 지표이고, $\eta_3(n)$은 $n$이 법 $7$로 $1, 2, 4$이면 $1$, $3, 5, 6$이면 $-1$, $0$이면 $0$이다. $\eta_1, \eta_2, \eta_4, \eta_5$는 실수값이 아닌 디리클레 지표이고, $k = 1, \dots, 5$에서 $\overline{\eta_k} = \eta_{6 - k}$이다. 곧 실수값이 아닌 네 지표는 켤레끼리 $\{\eta_1, \eta_5\}$, $\{\eta_2, \eta_4\}$의 두 짝을 이룬다.
4. ($L(1, \eta_k)$) 다음이 성립한다.
   - (i) $T_{\eta_1}(7) = \frac{29}{40} + \frac{23}{120}\sqrt{3}\, i$이고 $|T_{\eta_1}(7)|^2 = \frac{763}{1200} > \frac{9}{16}$이다. 따라서 $L(1, \eta_1) \ne 0$이다.
   - (ii) $T_{\eta_2}(9) = \frac{107}{180} - \frac{41}{360}\sqrt{3}\, i$이고 $|T_{\eta_2}(9)|^2 = \frac{50839}{129600} > \frac{9}{25}$이다. 따라서 $L(1, \eta_2) \ne 0$이다.
   - (iii) $T_{\eta_3}(4) = \frac{17}{12}$이고, $L(1, \eta_3)$은 $\frac{13}{60}$ 이상 $\frac{157}{60}$ 이하인 실수이다. 특히 $L(1, \eta_3) \ne 0$이다.
   - (iv) $L(1, \eta_5) = \overline{L(1, \eta_1)}$이고 $L(1, \eta_4) = \overline{L(1, \eta_2)}$이며, 둘 다 $0$이 아니다.

   따라서 주 지표가 아닌 모든 $\chi \in \mathfrak{X}_7$에서 $L(1, \chi) \ne 0$이다.
5. ($Z_5$와 $Z_7$) $Z_5$와 $Z_7$은 공집합이다. 이것은 $L(1, \eta_3) \ne 0$과 [[dirichlet-l-values-examples|L(1, χ) 의 예]]의 (3)만으로, 실수값이 아닌 지표의 $L(1, \chi)$를 계산하지 않고 [[nonvanishing-for-nonreal-characters|실수값이 아닌 지표의 L(1, χ) ≠ 0]]의 (3)에서 따른다.
:::

:::english
Put $\zeta = \frac12 + \frac{\sqrt3}{2} i$. For $n$ not divisible by $7$ let $e(n) = 0, 1, 2, 3, 4, 5$ according as $n \equiv 1, 3, 2, 6, 4, 5 \pmod 7$, and for $k = 0, \dots, 5$ let $\eta_k(n) = \zeta^{k e(n)}$ if $7 \nmid n$ and $\eta_k(n) = 0$ if $7 \mid n$.

1. $\zeta^2 = \zeta - 1$, $\zeta^3 = -1$, $\zeta^6 = 1$; the powers $\zeta^0, \dots, \zeta^5$ are distinct, and $\overline{\zeta^k} = \zeta^{6-k}$ for $k = 1, \dots, 5$.
2. Each $\eta_k$ lies in $\mathfrak{X}_7$ with $\eta_k(3) = \zeta^k$; they are distinct, $\mathfrak{X}_7 = \{\eta_0, \dots, \eta_5\}$ and $\eta_0 = \chi_0$.
3. $\eta_0$ and $\eta_3$ are real-valued ($\eta_3(n) = 1$ for $n \equiv 1, 2, 4$ and $-1$ for $n \equiv 3, 5, 6$); $\eta_1, \eta_2, \eta_4, \eta_5$ are not, and $\overline{\eta_k} = \eta_{6-k}$.
4. $T_{\eta_1}(7) = \frac{29}{40} + \frac{23}{120}\sqrt3\, i$ with $|T_{\eta_1}(7)|^2 = \frac{763}{1200} > \frac{9}{16}$; $T_{\eta_2}(9) = \frac{107}{180} - \frac{41}{360}\sqrt3\, i$ with $|T_{\eta_2}(9)|^2 = \frac{50839}{129600} > \frac{9}{25}$; $T_{\eta_3}(4) = \frac{17}{12}$ and $L(1, \eta_3) \in [\frac{13}{60}, \frac{157}{60}]$; $L(1, \eta_5)$ and $L(1, \eta_4)$ are the conjugates of $L(1, \eta_1)$ and $L(1, \eta_2)$. Hence $L(1, \chi) \ne 0$ for every non-principal $\chi$ modulo $7$.
5. $Z_5$ and $Z_7$ are empty; this already follows from the real characters alone by part (3) of the nonvanishing theorem for non-real characters.
:::

## 직관

법 $7$의 단원군은 $3$의 거듭제곱으로 모두 나오므로, 지표는 $3$에서의 값 하나로 정해지고 그 값은 $1$의 $6$제곱근입니다. $\zeta$는 거듭제곱이 그 여섯 개를 모두 지나는 수 가운데 하나이고, $\eta_k$는 $3$을 $\zeta^k$로 보내는 지표입니다. 켤레를 취하면 $\zeta^k$가 $\zeta^{6-k}$가 되므로, $\zeta^k$와 $\zeta^{6-k}$가 다른 $k = 1, 2, 4, 5$의 지표는 실수값이 아니고 켤레끼리 짝을 이룹니다. $k = 0$과 $k = 3$은 자기 자신과 짝이어서 실수값 지표입니다.

$L(1, \chi) \ne 0$은 [[dirichlet-l-value-at-one|L(1, χ)]]의 (5)대로 부분합 하나가 꼬리의 한계 $\varphi(7)/(\lfloor y \rfloor + 1) = 6/(\lfloor y \rfloor + 1)$보다 크다는 것을 보이면 됩니다. 짝의 다른 한쪽은 켤레이므로 따로 계산하지 않습니다. 그런데 [[nonvanishing-for-nonreal-characters|실수값이 아닌 지표의 L(1, χ) ≠ 0]]이 있으면 실수값이 아닌 지표의 계산은 필요조차 없고, 남는 일은 실수값 지표 $\eta_3$ 하나입니다. (5)가 그것을 보여 줍니다.

## 증명

:::idea
$U(7)$이 $[3]$으로 생성되는 원소 여섯 개인 순환군이므로 유한 아벨군의 지표의 순환군 판정으로 지표를 모두 얻습니다. $L(1, \chi) \ne 0$은 부분합을 분수와 $\sqrt3$으로 계산해 판정에 넣습니다.
:::

:::hint
$\zeta$의 거듭제곱은 $\zeta^2 = \zeta - 1$ 하나로 모두 계산됩니다. $a + b\sqrt3\, i$ 꼴($a$, $b$ 실수)의 절댓값의 제곱은 $a^2 + 3b^2$입니다.
:::

:::proof
**(1).** $\sqrt3\sqrt3 = 3$이고([[square-root-exists|제곱근의 존재]]의 (1)) [[complex-number|복소수]]의 곱셈의 정의에 의해
$$
\begin{aligned}
\zeta^2 &= \tfrac14 - \tfrac34 + 2 \cdot \tfrac12 \cdot \tfrac{\sqrt3}{2}\, i \\
&= -\tfrac12 + \tfrac{\sqrt3}{2}\, i = \zeta - 1
\end{aligned}
$$
이다. [[power-of-a-complex-number|복소수의 거듭제곱]]의 (1), (3)에 의해 $\zeta^3 = \zeta\zeta^2 = \zeta^2 - \zeta = -1$, $\zeta^4 = \zeta^3\zeta = -\zeta$, $\zeta^5 = -\zeta^2 = 1 - \zeta$, $\zeta^6 = (\zeta^3)^2 = 1$이고, 이것을 계산하면 진술의 여섯 수를 얻는다. 제곱근의 존재의 (1)에 의해 $0 < \sqrt3$이므로 $\sqrt3/2 \ne 0$이고, 여섯 수는 실수부와 허수부의 짝 $(1, 0)$, $(\frac12, \frac{\sqrt3}{2})$, $(-\frac12, \frac{\sqrt3}{2})$, $(-1, 0)$, $(-\frac12, -\frac{\sqrt3}{2})$, $(\frac12, -\frac{\sqrt3}{2})$가 서로 다르므로 서로 다르다. [[complex-conjugate|켤레복소수]]의 (1)에 의해 $\overline{a + bi} = a - bi$이므로 위 목록에서 $\overline{\zeta^1} = \zeta^5$, $\overline{\zeta^2} = \zeta^4$, $\overline{\zeta^3} = \zeta^3$, $\overline{\zeta^4} = \zeta^2$, $\overline{\zeta^5} = \zeta^1$이다.

**(2).** $7$은 소수이므로 [[group-of-units-modulo-n|법 n 의 단원군]]의 (6)에 의해 $U(7) = \{[1], [2], \dots, [6]\}$이다. $[3]^2 = [9] = [2]$, $[3]^3 = [6]$, $[3]^4 = [18] = [4]$, $[3]^5 = [12] = [5]$, $[3]^6 = [15] = [1]$이므로 $U(7)$의 원소 여섯이 모두 $[3]^0, \dots, [3]^5$에 나타나고, $U(7)$은 $[3]$으로 생성되는 [[cyclic-subgroup|순환군]]이며 원소가 $6$개이다. 이 계산은 $7$의 배수가 아닌 정수 $n$에서 $[n] = [3]^{e(n)}$이라는 것이기도 하다. 여기서 $7$의 배수가 아닌 $n$은 [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 법 $7$로 $1, \dots, 6$ 가운데 꼭 하나와 합동이므로 $e(n)$이 하나로 정해진다.

$k = 0, \dots, 5$에서 (1)과 거듭제곱의 (3)에 의해 $(\zeta^k)^6 = (\zeta^6)^k = 1$이므로 $\zeta^k \in \mu_6$이다([[roots-of-unity|1 의 거듭제곱근]]). [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (i)에 의해 $\lambda_k([3]) = \zeta^k$인 $U(7)$의 1차원 지표 $\lambda_k$가 있고, 모든 정수 $j$에서 $\lambda_k([3]^j) = (\zeta^k)^j = \zeta^{kj}$이다. $\gcd(n, 7) = 1$인 것은 $[n] \in U(7)$, 곧 $7 \nmid n$인 것과 같으므로, [[dirichlet-character|법 q 의 디리클레 지표]]의 정의에 의해 $7 \nmid n$이면 $\chi_{\lambda_k}(n) = \lambda_k([3]^{e(n)}) = \zeta^{k e(n)}$이고 $7 \mid n$이면 $\chi_{\lambda_k}(n) = 0$이다. 곧 $\eta_k = \chi_{\lambda_k} \in \mathfrak{X}_7$이다. $e(3) = 1$이므로 $\eta_k(3) = \zeta^k$이고, (1)에 의해 이 값들이 서로 다르므로 $\eta_0, \dots, \eta_5$는 서로 다르다. [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(7) = 6$이고 디리클레 지표의 (1)에 의해 $\mathfrak{X}_7$은 원소가 $6$개이므로, [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\mathfrak{X}_7 = \{\eta_0, \dots, \eta_5\}$이다. $\eta_0$의 값은 $7 \nmid n$이면 $\zeta^0 = 1$, $7 \mid n$이면 $0$이므로 디리클레 지표의 (4)에 의해 $\eta_0 = \chi_0$이다. 곱셈성은 디리클레 지표의 (2)의 (iv)이다.

**(3).** $\eta_3(n) = \zeta^{3e(n)} = (\zeta^3)^{e(n)} = (-1)^{e(n)}$이므로 $e(n)$이 짝수, 곧 $n$이 법 $7$로 $1, 2, 4$이면 $1$이고, 홀수, 곧 $3, 6, 5$이면 $-1$이다. $\eta_0$와 $\eta_3$의 값은 $-1$, $0$, $1$ 가운데 하나이므로 [[real-dirichlet-characters|실수값 디리클레 지표]]의 (1)에 의해 실수값 디리클레 지표이다. $k = 1, 2, 4, 5$에서 $\eta_k(3) = \zeta^k$는 (1)에 의해 $-1$, $0$, $1$ 가운데 어느 것도 아니므로, 실수값 디리클레 지표의 (1)에 의해 $\eta_k$는 실수값 디리클레 지표가 아니다. $k = 1, \dots, 5$에서 [[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 (1)에 의해 $\overline{\eta_k} \in \mathfrak{X}_7$이고, (1)에 의해 $\overline{\eta_k}(3) = \overline{\zeta^k} = \zeta^{6-k}$이다. (2)에 의해 $\mathfrak{X}_7$의 원소 가운데 $3$에서의 값이 $\zeta^{6-k}$인 것은 $\eta_{6-k}$뿐이므로 $\overline{\eta_k} = \eta_{6-k}$이다.

**(4).** $\eta_1$의 $n = 1, \dots, 7$에서의 값은 $e(n) = 0, 2, 1, 4, 5, 3$과 $7 \mid 7$에서 $1, \zeta^2, \zeta, \zeta^4, \zeta^5, -1, 0$이다. $\lfloor 7 \rfloor = 7$이므로 [[complex-finite-sum|복소수의 유한 합]]의 (1)로 실수부와 허수부를 따로 더하고 허수부에서 $\sqrt3$을 묶으면 $T_{\eta_1}(7) = a_1 + b_1\sqrt3\, i$이고
$$
\begin{aligned}
a_1 &= 1 - \tfrac14 + \tfrac16 - \tfrac18 + \tfrac1{10} - \tfrac16 \\
&= \tfrac{29}{40}, \\
b_1 &= \tfrac14 + \tfrac16 - \tfrac18 - \tfrac1{10} = \tfrac{23}{120}
\end{aligned}
$$
이다. $(b_1\sqrt3)^2 = 3b_1^2$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해
$$
\begin{aligned}
|T_{\eta_1}(7)|^2 &= \bigl(\tfrac{29}{40}\bigr)^2 + 3\bigl(\tfrac{23}{120}\bigr)^2 \\
&= \tfrac{9156}{14400} = \tfrac{763}{1200}
\end{aligned}
$$
이고 $\frac{9}{16} = \frac{675}{1200}$보다 크다. $0 \le |T_{\eta_1}(7)|$이고 $|T_{\eta_1}(7)| \le \frac34$이면 제곱이 $\frac{9}{16}$ 이하일 것이므로 $|T_{\eta_1}(7)| > \frac34 = \varphi(7)/(\lfloor 7 \rfloor + 1)$이다. [[dirichlet-l-value-at-one|L(1, χ)]]의 (5)에 의해 $L(1, \eta_1) \ne 0$이다.

$\eta_2$의 $n = 1, \dots, 9$에서의 값은 $\zeta^{2e(n)}$과 $\zeta^6 = 1$에 의해 $1, \zeta^4, \zeta^2, \zeta^2, \zeta^4, 1, 0, 1, \zeta^4$이다. 같은 방법으로 $T_{\eta_2}(9) = a_2 + b_2\sqrt3\, i$이며
$$
\begin{aligned}
a_2 &= 1 - \tfrac14 - \tfrac16 - \tfrac18 - \tfrac1{10} \\
&\quad + \tfrac16 + \tfrac18 - \tfrac1{18} = \tfrac{107}{180}, \\
b_2 &= -\tfrac14 + \tfrac16 + \tfrac18 - \tfrac1{10} - \tfrac1{18} \\
&= -\tfrac{41}{360}
\end{aligned}
$$
이고
$$
\begin{aligned}
|T_{\eta_2}(9)|^2 &= \bigl(\tfrac{107}{180}\bigr)^2 + 3\bigl(\tfrac{41}{360}\bigr)^2 \\
&= \tfrac{45796 + 5043}{129600} = \tfrac{50839}{129600}
\end{aligned}
$$
이다. $\frac{9}{25} = \frac{46656}{129600}$보다 크므로 위와 같이 $|T_{\eta_2}(9)| > \frac35 = \varphi(7)/(\lfloor 9 \rfloor + 1)$이고, L(1, χ)의 (5)에 의해 $L(1, \eta_2) \ne 0$이다.

$\eta_3$의 $n = 1, 2, 3, 4$에서의 값은 (3)에 의해 $1, 1, -1, 1$이므로 $T_{\eta_3}(4) = 1 + \frac12 - \frac13 + \frac14 = \frac{17}{12}$이다. L(1, χ)의 (4)에 의해 $L(1, \eta_3) = \iota(x)$인 실수 $x$가 있고, 그 항목의 (3)과 복소수의 절댓값의 (5)에 의해 $|x - \frac{17}{12}| \le \frac{6}{5}$이다. [[absolute-value|절댓값]]의 성질로 $\frac{17}{12} - \frac65 = \frac{13}{60} \le x \le \frac{17}{12} + \frac65 = \frac{157}{60}$이고, $\frac{13}{60} > 0$이므로 $L(1, \eta_3) \ne 0$이다.

(3)에 의해 $\eta_5 = \overline{\eta_1}$, $\eta_4 = \overline{\eta_2}$이므로 L(1, χ)의 (4)에 의해 $L(1, \eta_5) = \overline{L(1, \eta_1)}$, $L(1, \eta_4) = \overline{L(1, \eta_2)}$이다. [[complex-conjugate|켤레복소수]]의 (2)에 의해 $0$이 아닌 복소수의 켤레는 $0$이 아니므로 둘 다 $0$이 아니다. (2)에 의해 주 지표가 아닌 법 $7$의 지표는 $\eta_1, \dots, \eta_5$뿐이므로 마지막 문장이 따른다.

**(5).** (3)에 의해 주 지표가 아닌 법 $7$의 실수값 디리클레 지표는 $\eta_3$뿐이고, (4)의 (iii)에 의해 $L(1, \eta_3) \ne 0$이다. [[nonvanishing-for-nonreal-characters|실수값이 아닌 지표의 L(1, χ) ≠ 0]]의 (3)에 의해 $Z_7$은 공집합이다. [[dirichlet-characters-examples|디리클레 지표의 예]]의 (3)에 의해 주 지표가 아닌 법 $5$의 실수값 디리클레 지표는 $2$에서의 값이 $-1$인 것 하나뿐이고, [[dirichlet-l-values-examples|L(1, χ) 의 예]]의 (3)에 의해 그 $L(1, \chi)$는 $0$이 아니다. 실수값이 아닌 지표의 L(1, χ) ≠ 0의 (3)에 의해 $Z_5$도 공집합이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 5 와 법 7 의 L(1, χ) 의 근삿값]
주 지표가 아닌 법 $5$, $7$의 지표에서 $L(1, \chi)$를 프로그램으로 계산한 값은 다음과 같습니다. 이 값들은 증명한 것이 아니라 계산한 것입니다.

| 법 | 지표 | $L(1, \chi)$ |
|---|---|---|
| 5 | $\chi(2) = i$ | 0.8648 + 0.2042i |
| 5 | $\chi(2) = -i$ | 0.8648 − 0.2042i |
| 5 | $\chi(2) = -1$ | 0.4304 |
| 7 | $\eta_1$ | 0.8042 + 0.3987i |
| 7 | $\eta_5$ | 0.8042 − 0.3987i |
| 7 | $\eta_2$ | 0.5377 − 0.1053i |
| 7 | $\eta_4$ | 0.5377 + 0.1053i |
| 7 | $\eta_3$ | 1.1874 |

켤레 짝의 값은 서로 켤레이고, 실수값 지표의 값은 실수입니다. 법 $7$의 값은 모두 위 진술의 (4)가 준 범위 안에 있습니다. 예를 들어 $L(1, \eta_3) \approx 1.1874$는 $\frac{13}{60} \approx 0.217$과 $\frac{157}{60} \approx 2.617$ 사이에 있습니다.
:::

:::counterexample[η₂ 에서 y = 8 로는 판정이 되지 않는다]
$T_{\eta_2}(8) = \frac{13}{20} - \frac{7}{120}\sqrt3\, i$이고 $|T_{\eta_2}(8)|^2 = \frac{2077}{4800}$입니다. $2077 \cdot 9 = 18693 < 19200 = 4 \cdot 4800$이므로 $|T_{\eta_2}(8)|^2 < \frac49$이고, $|T_{\eta_2}(8)|$은 한계 $\varphi(7)/(\lfloor 8 \rfloor + 1) = \frac23$보다 작습니다. 그래서 [[dirichlet-l-value-at-one|L(1, χ)]]의 (5)를 $y = 8$에서는 쓸 수 없습니다. 자연수 $y$ 가운데 $\eta_2$에서 판정이 처음 되는 것은 $y = 9$이고, $\eta_1$에서는 $y = 7$, $\eta_3$에서는 $y = 4$입니다. 판정이 되지 않는 $y$가 있다고 해서 $L(1, \eta_2) = 0$인 것은 아닙니다.
:::

## 역사와 맥락

디리클레는 1837년 논문에서 법이 홀수인 소수 $p$일 때 원시근 $c$를 고정하고 $n$의 지수 $\gamma_n$을 두어, $1$의 $(p - 1)$제곱근 $\omega$마다 계수가 $\omega^{\gamma_n}$인 급수를 만들었습니다. 이 항목의 $e(n)$은 $p = 7$, $c = 3$의 지수이고 $\eta_k$는 그 계수입니다. 디리클레는 $\omega$와 그 켤레에 대응하는 두 급수를 짝지어 실수가 아닌 값을 갖는 경우를 다루었는데, 그 짝이 (3)의 $\{\eta_1, \eta_5\}$, $\{\eta_2, \eta_4\}$입니다.

## 확인 질문

:::check[점마다 곱 $\eta_1\eta_2$는 $\eta_0, \dots, \eta_5$ 가운데 어느 것입니까?]
[[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]의 (1)에 의해 $\eta_1\eta_2 \in \mathfrak{X}_7$이고, $3$에서의 값은 $\eta_1(3)\eta_2(3) = \zeta \cdot \zeta^2 = \zeta^3 = -1$입니다. (2)에 의해 $3$에서의 값이 $\zeta^3$인 지표는 $\eta_3$뿐이므로 $\eta_1\eta_2 = \eta_3$입니다.
:::

:::check[(4)에서 $\eta_4$와 $\eta_5$의 부분합을 따로 계산하지 않아도 되는 까닭은 무엇입니까?]
(3)에 의해 $\eta_4 = \overline{\eta_2}$, $\eta_5 = \overline{\eta_1}$이고, [[dirichlet-l-value-at-one|L(1, χ)]]의 (4)에 의해 켤레 지표의 $L(1, \cdot)$은 원래 값의 켤레입니다. $0$이 아닌 복소수의 켤레는 $0$이 아닙니다.
:::

:::check[(5)의 증명에는 (4)의 어느 계산이 쓰입니까?]
(iii)의 $\eta_3$ 계산 하나만 쓰입니다. 실수값이 아닌 지표 $\eta_1, \eta_2, \eta_4, \eta_5$는 [[nonvanishing-for-nonreal-characters|실수값이 아닌 지표의 L(1, χ) ≠ 0]]의 (1)이 계산 없이 다루므로, (i), (ii), (iv)는 같은 결론을 부분합으로 따로 확인한 것입니다.
:::
