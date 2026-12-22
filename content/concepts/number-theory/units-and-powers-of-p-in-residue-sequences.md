---
title: 맞물린 열의 가역원과 p 의 거듭제곱
title_en: Units and Powers of p among Compatible Sequences
aliases: [맞물린 열의 가역원, 맞물린 열의 정역, units of the ring of compatible sequences]
kind: lemma
field: number-theory
msc: ["11S99", "13J10"]
level: undergrad
summary: 맞물린 잉여류의 열의 환에서, n번째 성분이 0 인 원소는 pⁿ 의 배수이고 그 몫은 하나뿐이다. 첫째 성분이 0 이 아닌 원소는 모두 가역원이고, 0 이 아닌 원소는 p 의 거듭제곱과 가역원의 곱으로 꼭 한 가지로 쓰인다. 그래서 이 환은 정역이다.
requires: [set, function, recursion-theorem, prime-number, divisibility, integer-cancellation, well-ordering-principle, greatest-common-divisor, chinese-remainder-theorem, congruence-modulo-n, integers-modulo-n, prime-power-divisors, binary-operation, group-of-units-modulo-n, power-in-a-group, ring, ring-examples, ring-basic-properties, ring-homomorphism, integral-domain, field, compatible-residue-sequences]
proof: full
sources:
  - ref: caruso-p-adic-computations
    loc: "1.1.2절 Second definition: projective limits, Proposition 1.1 과 그 증명, 그 뒤의 문단 (p.5–6)"
    checked: original
    note: "출처 Proposition 1.1 의 (a)는 p진 정수가 가역일 필요충분조건이 π₁(x) 가 0 이 아닌 것이라고 진술한다. 이 항목의 (2)의 (i)이다. (b)의 증명은 0 이 아닌 p진 정수를 pⁿu 꼴로 쓸 때 자릿수 전개의 끝에 있는 0 의 개수를 n 으로 잡고, 그것이 π_n(x) = 0 인 가장 큰 정수 n 과 같다고 적는다. 이 항목은 뒤의 말에서 시작해 0 이 아닌 가장 앞의 성분의 번호로 정한다. 출처는 n 과 u 가 하나뿐이라는 것을 이 증명에서 말하지 않는다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Algebraic perspective 절, Definition of ℤ_p 소절의 연습, Constructing ℚ_p 소절의 명제 [Non-multiples of p are all invertible] 와 그 뒤의 예, 명제 [ℚ_p looks like formal Laurent series], tex/calculus/p-adic.tex:156–158, 199–233, 266–270"
    checked: original
    note: "출처는 정역이라는 것을 연습으로 남긴다. 명제의 증명은 법 p^e 의 역원들이 서로 맞물린다고 적고 까닭은 적지 않는다. 이 항목은 역원이 법마다 하나뿐이라는 것으로 그 까닭을 보인다. 뒤의 명제는 ℚ_p 의 0 이 아닌 원소가 p^k u (k 는 정수, u 는 ℤ_p 의 가역원) 꼴로 하나로 쓰인다고 증명 없이 적으며, (3)은 이 환 안에서의 그 꼴이다. 출처의 예는 3진에서 −1/2 의 성분을 구한다. 예시 '3 의 역원의 성분'과 확인 질문 'S₃ 에서 2 의 역원의 처음 네 성분은?'은 같은 종류의 계산이다."
  - ref: stein-algebraic-number-theory
    loc: "14.2.2절 The Field of p-adic Numbers 의 첫 문단 (p.151); 20장 Exercises 의 둘째 묶음, 연습문제 12 (p.210)"
    checked: original
    note: "출처는 10진 수의 환이 체가 아니라는 것을, 법 2ⁿ 으로 1 이고 법 5ⁿ 으로 0 인 수를 중국인의 나머지 정리로 찾아 만든 원소로 설명하고 그 끝자리 …8212890625 를 적는다. 반례 '소수 5 대신 10 을 쓰면'의 열이 이것이다. 연습문제 12 의 (a)는 서로 다른 소수 p, q 에 대해 pq진 수의 환이 ℚ_p × ℚ_q 와 동형임을 보이라는 문제이고, 출처는 10진 수의 환이 ℚ₂ × ℚ₅ 와 동형이라는 근거로 이 문제를 가리킨다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 소수이다. 맞물린 열의 환 $\mathsf{S}_p$, 성분 $x(n)$, 동치류 $[a]_m$, 환 준동형 $\theta : \mathbb{Z} \to \mathsf{S}_p$는 [[compatible-residue-sequences|맞물린 잉여류의 열]]의 것이다. $0$ 이상인 정수 $k$에 대한 거듭제곱 $p^k$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이고($p^0 = 1$), $p^k \cdot x$는 환 $\mathsf{S}_p$에서의 [[ring|정수배]]이다. 가역원과 $\mathsf{S}_p^{\times}$는 [[field|가역원과 체]], 정역은 [[integral-domain|영인자와 정역]]의 것이다. 아래에서 $x$, $x'$, $y$, $y'$은 $\mathsf{S}_p$의 원소이다.

1. ($p$의 거듭제곱으로 나누기)
   - (i) $k \ge 0$이 정수이고 $p^k \cdot y = p^k \cdot y'$이면 $y = y'$이다.
   - (ii) $n$이 자연수일 때, $x(n) = [0]_{p^n}$인 것은 정확히 $x = p^n \cdot y$인 $y$가 있을 때이다. 그런 $y$는 (i)에 의해 하나뿐이고, 모든 자연수 $m$에서
     $$
     \begin{aligned}
     &y(m) = {} \\
     &\quad \{b \in \mathbb{Z} : p^n b \in x(m+n)\}
     \end{aligned}
     $$
     이다.
   - (iii) $n$이 자연수일 때, $x(n) = x'(n)$인 것은 정확히 $x - x' = p^n \cdot y$인 $y$가 있을 때이다.
2. (가역원)
   - (i) $x$가 가역원인 것은 정확히 $x(1) \ne [0]_p$일 때이다. 이때 모든 자연수 $n$에서 $x(n)$은 환 $\mathbb{Z}_{p^n}$의 가역원이고, $x^{-1}$의 $n$번째 성분은 $x(n)$의 역원이다.
   - (ii) 정수 $a$에 대하여, $\theta(a)$가 가역원인 것은 정확히 $p \nmid a$일 때이다.
3. ($p$의 거듭제곱과 가역원의 곱) $x \ne 0$이면
   $$
   x = p^k \cdot u, \quad k \ge 0, \quad u \in \mathsf{S}_p^{\times}
   $$
   인 정수 $k$와 $u$의 쌍 $(k, u)$가 정확히 하나 있다. 이 $k$와 자연수 $n$에 대하여, $x(n) = [0]_{p^n}$인 것은 정확히 $n \le k$일 때이다.
4. (정역) $\mathsf{S}_p$는 정역이다. $k$, $l \ge 0$이 정수이고 $u$, $v \in \mathsf{S}_p^{\times}$이면 $(p^k \cdot u)(p^l \cdot v) = p^{k+l} \cdot (uv)$이고 $uv \in \mathsf{S}_p^{\times}$이다.
:::

:::english
Let $p$ be a prime number. The ring $\mathsf{S}_p$ of compatible sequences, the components $x(n)$, the classes $[a]_m$ and the ring homomorphism $\theta : \mathbb{Z} \to \mathsf{S}_p$ are as in the entry on compatible sequences of residue classes. The powers $p^k$ for integers $k \ge 0$ are as in the entry on powers of a prime ($p^0 = 1$), and $p^k \cdot x$ is an integer multiple in the ring $\mathsf{S}_p$. Units and $\mathsf{S}_p^{\times}$ are as in the entry on units and fields, and integral domains are as in the entry on integral domains. Below, $x$, $x'$, $y$, $y'$ are elements of $\mathsf{S}_p$.

1. (Dividing by powers of $p$)
   - (i) If $k \ge 0$ is an integer and $p^k \cdot y = p^k \cdot y'$, then $y = y'$.
   - (ii) For a natural number $n$, we have $x(n) = [0]_{p^n}$ exactly when there is $y$ with $x = p^n \cdot y$. By (i) there is only one such $y$, and for every natural number $m$
     $$
     \begin{aligned}
     &y(m) = {} \\
     &\quad \{b \in \mathbb{Z} : p^n b \in x(m+n)\}.
     \end{aligned}
     $$
   - (iii) For a natural number $n$, we have $x(n) = x'(n)$ exactly when there is $y$ with $x - x' = p^n \cdot y$.
2. (Units)
   - (i) $x$ is a unit exactly when $x(1) \ne [0]_p$. In that case $x(n)$ is a unit of the ring $\mathbb{Z}_{p^n}$ for every natural number $n$, and the $n$th component of $x^{-1}$ is the inverse of $x(n)$.
   - (ii) For an integer $a$, $\theta(a)$ is a unit exactly when $p \nmid a$.
3. (Product of a power of $p$ and a unit) If $x \ne 0$, there is exactly one pair $(k, u)$ of an integer $k$ and an element $u$ with
   $$
   x = p^k \cdot u, \quad k \ge 0, \quad u \in \mathsf{S}_p^{\times}.
   $$
   For this $k$ and a natural number $n$, we have $x(n) = [0]_{p^n}$ exactly when $n \le k$.
4. (Integral domain) $\mathsf{S}_p$ is an integral domain. If $k$, $l \ge 0$ are integers and $u$, $v \in \mathsf{S}_p^{\times}$, then $(p^k \cdot u)(p^l \cdot v) = p^{k+l} \cdot (uv)$ and $uv \in \mathsf{S}_p^{\times}$.
:::

## 직관

십진법으로 적은 정수의 끝에 $0$이 두 개 붙어 있으면 그 수는 $100$의 배수이고, 끝의 $0$ 두 개를 지우면 몫이 나옵니다. 맞물린 열에서도 비슷한 일이 일어납니다. $n$번째 성분이 $[0]_{p^n}$이면 그 열은 $p^n$의 배수입니다. 몫의 $m$번째 성분을 알려면 원래 열의 $(m+n)$번째 성분까지 봐야 합니다. $p^n$으로 나누면서 정보가 $n$단계만큼 줄어들기 때문입니다.

(2)는 이 환이 정수의 환과 크게 다른 곳입니다. $\mathbb{Z}$의 가역원은 $1$과 $-1$뿐이지만, $\mathsf{S}_p$에서는 $p$로 나누어떨어지지 않는 정수가 모두 가역원이 됩니다. 법 $p$에서 $0$이 아닌 수는 $p$와 서로소이고, 그러면 법 $p^n$에서도 역원이 있습니다. 법마다 역원이 하나뿐이므로 그것들은 저절로 맞물립니다. 법마다 역원을 골라 맞추는 일은 필요 없습니다.

(3)은 두 사실을 합친 것입니다. $0$이 아닌 열에서 $p$를 뗄 수 있는 만큼 떼면, 남은 것은 첫째 성분이 $0$이 아니어서 가역원입니다. 그래서 가역원을 곱하는 차이를 접어 두면, $0$이 아닌 원소는 $p$가 몇 번 나오느냐로만 갈립니다.

## 증명

:::idea
성분을 정수로 나타내어 정수의 나누어떨어짐으로 옮긴다. (1)에서는 $p^{m+n} \mid p^n c$와 $p^m \mid c$가 같은 말이라는 것을 쓴다. (2)에서는 법 $p^n$의 역원이 하나뿐이라는 것을 쓴다. (3)은 $0$이 아닌 가장 앞의 성분에서 $k$를 읽는다.
:::

:::hint
(1)의 (ii)에서 $x(n) = [0]_{p^n}$이면 $x(m+n)$의 원소는 모두 $p^n$의 배수이다. 그 원소를 $p^n$으로 나누어 $y(m)$을 만들자.
:::

:::hint
(2)에서 $x(n)$의 역원을 $y(n)$이라 하자. $y(n+1)$의 원소 $b$를 하나 잡고 $[b]_{p^n}$도 $x(n)$의 역원인지 보자.
:::

:::hint
(3)의 유일성에서는 $x = p^k \cdot u$이고 $u$가 가역원이면 $x(k+1) \ne [0]_{p^{k+1}}$이라는 것을 보인다.
:::

:::proof
"열의 (n)"은 [[compatible-residue-sequences|맞물린 잉여류의 열]]의 번호이다. $z(m) = [c]_{p^m}$이면 $(p^k \cdot z)(m) = [p^k c]_{p^m}$이라는 열의 (5)의 (ii)를 되풀이하여 쓴다. 또 $c$가 정수, $m$이 자연수, $k \ge 0$이 정수일 때 다음이 성립한다.

(가) $p^{m+k} \mid p^k c$인 것은 정확히 $p^m \mid c$일 때이다.

$p^{m+k} = p^k p^m$이므로([[prime-power-divisors]]의 (1)의 (ii)), $p^k c = p^k p^m t$인 정수 $t$가 있는 것은 $p^k \ne 0$과 [[integer-cancellation]]의 (2)에 의해 정확히 $c = p^m t$인 $t$가 있을 때이다.

**(1)의 증명.** (i) $z = y - y'$이라 하면 $p^k \cdot z = 0$이다. $m$이 자연수라 하고 $c \in z(m+k)$라 하자. $z(m+k) = [c]_{p^{m+k}}$이므로 $[p^k c]_{p^{m+k}} = [0]_{p^{m+k}}$, 곧 $p^{m+k} \mid p^k c$이고 (가)에 의해 $p^m \mid c$이다. 열의 (1)의 (ii)에 의해 $z(m) = [c]_{p^m} = [0]_{p^m}$이다. 모든 $m$에서 그러하므로 $z = 0$이고 $y = y'$이다.

(ii) $x = p^n \cdot y$이고 $y(n) = [c]_{p^n}$이면 $x(n) = [p^n c]_{p^n} = [0]_{p^n}$이다.

거꾸로 $x(n) = [0]_{p^n}$이라 하고, 각 자연수 $m$에 대하여 $y(m) = \{b \in \mathbb{Z} : p^n b \in x(m+n)\}$으로 두자. $a \in x(m+n)$이라 하면 $x(m+n) = [a]_{p^{m+n}}$이다. 열의 (1)의 (ii)에 의해 $a \in x(n) = [0]_{p^n}$이므로 $a = p^n c$인 정수 $c$가 있다. 정수 $b$에 대하여 $p^n b \in x(m+n)$인 것은 정확히 $p^{m+n} \mid p^n(b - c)$일 때이고, (가)에 의해 정확히 $p^m \mid b - c$일 때이다. 따라서 $y(m) = [c]_{p^m} \in \mathbb{Z}_{p^m}$이다. $b \in y(m+1)$이면 $p^n b \in x(m+1+n) \subseteq x(m+n)$이므로 $b \in y(m)$이다. 곧 $y(m+1) \subseteq y(m)$이고 $y \in \mathsf{S}_p$이다. 위의 $a$는 $x(m)$에도 속하므로 $x(m) = [a]_{p^m} = [p^n c]_{p^m} = (p^n \cdot y)(m)$이다. 그러므로 $x = p^n \cdot y$이다. 그런 원소는 (i)에 의해 하나뿐이므로, $x = p^n \cdot y$인 $y$의 성분은 위의 식으로 주어진다.

(iii) 열의 (4)에 의해 $(x - x')(n) = x(n) - x'(n)$이므로 $x(n) = x'(n)$인 것은 정확히 $(x - x')(n) = [0]_{p^n}$일 때이다. $x - x'$에 (ii)를 쓴다.

**(2)의 증명.** (i) $xy = 1$인 $y$가 있으면 $x(1)y(1) = [1]_p$이다. $[1]_p \ne [0]_p$이므로 $x(1) \ne [0]_p$이다.

거꾸로 $x(1) \ne [0]_p$라 하자. $n$이 자연수이고 $a \in x(n)$이면 $x(n) = [a]_{p^n}$이고 $x(1) = [a]_p \ne [0]_p$이므로 $p \nmid a$이다. [[prime-power-divisors]]의 (4)에 의해 $\gcd(p^n, a) = 1$이므로 [[group-of-units-modulo-n]]의 (1)에 의해 $x(n) \in U(p^n)$이다. $p^n \ge 2$이므로 [[field]]의 (2)의 (iii)에 의해 $x(n)$은 환 $\mathbb{Z}_{p^n}$의 가역원이다. 그 역원은 하나뿐이므로 그것을 $y(n)$이라 하면 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수 $y$가 정해진다. $a \in x(n+1)$, $b \in y(n+1)$이라 하면 $ab \equiv 1 \pmod{p^{n+1}}$이고, $p^n \mid p^{n+1}$이므로 $ab \equiv 1 \pmod{p^n}$이다. $x(n) = [a]_{p^n}$이므로 $x(n)[b]_{p^n} = [1]_{p^n}$이고, 역원이 하나뿐이므로 $y(n) = [b]_{p^n}$이다. 곧 $b \in y(n)$이다. 따라서 $y(n+1) \subseteq y(n)$이고 $y \in \mathsf{S}_p$이다. 모든 성분에서 $x(n)y(n) = [1]_{p^n}$이므로 $xy = 1$이고, $\mathsf{S}_p$는 가환환이므로 $x$는 가역원이며 $x^{-1} = y$이다.

(ii) $\theta(a)(1) = [a]_p$이고, 이것이 $[0]_p$와 다른 것은 정확히 $p \nmid a$일 때이다. (i)을 쓴다.

**(3)의 증명.** *있다.* $x \ne 0$이므로 $x(n) \ne [0]_{p^n}$인 자연수 $n$이 있다. 그 가운데 가장 작은 것을 $n_0$이라 하고([[well-ordering-principle|정렬 원리]]의 (2)) $k = n_0 - 1 \ge 0$으로 두자. $k = 0$이면 $x(1) \ne [0]_p$이므로 (2)의 (i)에 의해 $u = x$가 가역원이고 $x = p^0 \cdot u$이다. $k \ge 1$이면 $k < n_0$이므로 $x(k) = [0]_{p^k}$이고, (1)의 (ii)에 의해 $x = p^k \cdot u$인 $u$가 있다. $u(1) = [0]_p$라면 $u = p \cdot w$인 $w$가 있고
$$
x = p^k \cdot (p \cdot w) = p^{k+1} \cdot w
$$
이다(정수배는 열의 (5)에 의해 $\theta$의 값을 곱하는 것이고 $\theta(p^k)\theta(p) = \theta(p^{k+1})$이다). 그러면 (1)의 (ii)에 의해 $x(n_0) = [0]_{p^{n_0}}$이 되어 모순이다. 따라서 $u(1) \ne [0]_p$이고 $u$는 가역원이다.

*성분.* $(k, u)$를 $x = p^k \cdot u$, $k \ge 0$, $u \in \mathsf{S}_p^{\times}$인 아무 쌍이라 하고 $c \in u(k+1)$이라 하자. (2)의 (i)에 의해 $u(1) = [c]_p \ne [0]_p$이므로 $p \nmid c$이다. $x(k+1) = [p^k c]_{p^{k+1}}$이고, (가)를 $m = 1$에 쓰면 $p^{k+1} \nmid p^k c$이므로 $x(k+1) \ne [0]_{p^{k+1}}$이다. $n \ge k + 1$이고 $x(n) = [0]_{p^n}$이면 $0 \in x(n) \subseteq x(k+1)$이 되어 $x(k+1) = [0]_{p^{k+1}}$이므로 모순이다. 따라서 $n > k$이면 $x(n) \ne [0]_{p^n}$이다. $n \le k$이면 $c' \in u(n)$에 대하여 $x(n) = [p^k c']_{p^n} = [0]_{p^n}$이다.

*하나뿐이다.* 위에 의해 $k + 1$은 $x(n) \ne [0]_{p^n}$인 가장 작은 자연수 $n$이므로 $k$는 $x$로 정해진다. $k$가 같으면 (1)의 (i)에 의해 $u$도 같다.

**(4)의 증명.** 정수배를 $\theta$의 값의 곱으로 바꾸면
$$
\begin{aligned}
&(p^k \cdot u)(p^l \cdot v) \\
&\quad = \theta(p^k)\,u\,\bigl(\theta(p^l)\,v\bigr) \\
&\quad = \theta(p^{k+l})\,(uv) = p^{k+l} \cdot (uv)
\end{aligned}
$$
이고, [[field]]의 (1)에 의해 $uv$는 가역원이다. $x \ne 0$, $y \ne 0$이면 (3)에 의해 $x = p^k \cdot u$, $y = p^l \cdot v$로 쓸 수 있고 $xy = p^{k+l} \cdot (uv)$이다. (3)의 마지막 문장에 의해 $(xy)(k+l+1) \ne [0]_{p^{k+l+1}}$이므로 $xy \ne 0$이다. $\mathsf{S}_p$는 단위원을 갖는 가환환이므로 정역이다. $\blacksquare$
:::

## 예시와 반례

:::example[3 의 역원의 성분]
$p = 2$이면 $2 \nmid 3$이므로 (2)의 (ii)에 의해 $\theta(3)$은 $\mathsf{S}_2$의 가역원입니다. 역원의 $n$번째 성분은 법 $2^n$에서의 $3$의 역원입니다. $3 \cdot 1 - 1 = 2$, $3 \cdot 3 - 1 = 8$, $3 \cdot 11 - 1 = 32$이므로 처음 다섯 성분은
$$
[1]_2,\ [3]_4,\ [3]_8,\ [11]_{16},\ [11]_{32}
$$
입니다. $3b = 1$인 정수 $b$는 없으므로 이 열은 정수가 주는 열이 아닙니다.
:::

:::example[72 를 p 의 거듭제곱과 가역원으로 나누기]
$72 = 2^3 \cdot 9 = 3^2 \cdot 8$입니다. $\mathsf{S}_2$에서는 $\theta(72) = 2^3 \cdot \theta(9)$이고 $\theta(9)$가 가역원이므로 (3)의 $k$는 $3$입니다. $\mathsf{S}_3$에서는 $\theta(72) = 3^2 \cdot \theta(8)$이고 $k = 2$입니다. $\mathsf{S}_5$에서는 $\theta(72)$ 자신이 가역원이고 $k = 0$입니다.
:::

:::counterexample[소수 5 대신 10 을 쓰면]
소수가 아닌 $10$으로 같은 일을 하면 (4)는 거짓이 됩니다. 각 자연수 $n$에서 $2^n$과 $5^n$은 서로소이므로, [[chinese-remainder-theorem|중국인의 나머지 정리]]에 의해 법 $2^n$으로 $1$이고 법 $5^n$으로 $0$인 정수가 있고, 그런 정수 전체는 법 $10^n$의 동치류 하나입니다. 그것을 $e(n)$이라 합시다. $e(n+1)$의 정수는 $e(n)$의 두 조건도 만족하므로 $e(n+1) \subseteq e(n)$입니다. 처음 세 성분은 $[5]_{10}$, $[25]_{100}$, $[625]_{1000}$입니다.

$e(1) \ne [0]_{10}$이고 $e(1) \ne [1]_{10}$이므로 $e$는 $0$도 $1$도 아닙니다. 그런데 $a \in e(n)$이면 $a(a - 1)$은 $5^n$과 $2^n$으로 나누어떨어지고, 따라서 $10^n$으로 나누어떨어집니다. 성분마다 곱하면 $e(e - 1) = 0$입니다. $0$이 아닌 두 원소의 곱이 $0$이므로 정역이 아닙니다. 첫째 성분이 $0$이 아닌 $e$가 가역원이 아니라는 것도 여기서 나옵니다.
:::

## 확인 질문

:::check[S₃ 에서 2 의 역원의 처음 네 성분은?]
법 $3$, $9$, $27$, $81$에서의 $2$의 역원은 차례로 $2$, $5$, $14$, $41$입니다. $2 \cdot 2 = 4$, $2 \cdot 5 = 10$, $2 \cdot 14 = 28$, $2 \cdot 41 = 82$로 확인할 수 있습니다. $14 \equiv 5 \pmod 9$처럼 뒤의 것은 앞의 것과 맞물립니다.
:::

:::check[두 가역원의 합도 가역원인가?]
언제나 그렇지는 않습니다. $1 + (-1) = 0$은 가역원이 아니고, $p = 5$이면 $\theta(2) + \theta(3) = \theta(5)$도 가역원이 아닙니다. $p = 2$이면 두 가역원의 합은 결코 가역원이 아닙니다. 두 원소의 첫째 성분이 모두 $[1]_2$이므로 합의 첫째 성분은 $[0]_2$입니다.
:::
