---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "Unique Readability 절, 첫째 Problem, content/first-order-logic/syntax-and-semantics/unique-readability.tex:72–74 — 문제 '항의 길이의 홀짝'과 같은 발상(항에 나오는 기호의 개수에 관한 성질을 항에 대한 귀납으로 보이기. 출처는 왼쪽 괄호와 오른쪽 괄호의 개수가 같다는 것)"
added: 2026-12-16
---

:::exercise[함수 기호와 관계 기호의 부호]
[[first-order-language|1차 언어]]의 표기를 쓴다.

1. $f^2_3$과 $R^1_2$를 $\Sigma = \mathbb{Z} \times \mathbb{Z}$의 순서쌍으로 적어라.
2. 순서쌍 $(4, 40)$, $(4, 7)$은 함수 기호이다. 각각 $f^k_n$ 꼴로 적고 자리수를 구하라.
3. 순서쌍 $(5, 12)$, $(5, 10)$은 관계 기호이다. 각각 $R^k_n$ 꼴로 적고 자리수를 구하라.
:::

:::solution
짝짓기 함수 $\pi(k, l) = 2^{k-1}(2l - 1)$을 쓴다. [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 (5)에 의해 자연수 $m$을 $m = 2^r o$($r \ge 0$, $o$는 홀수인 자연수)로 쓰는 방법은 하나뿐이고, $\kappa_1(m) = r + 1$, $\kappa_2(m) = (o + 1)/2$이다.

1. $f^2_3 = (4, \pi(3, 3))$이고 $\pi(3, 3) = 2^2 \cdot 5 = 20$이므로 $f^2_3 = (4, 20)$이다. $R^1_2 = (5, \pi(2, 2))$이고 $\pi(2, 2) = 2 \cdot 3 = 6$이므로 $R^1_2 = (5, 6)$이다.

2. $40 = 2^3 \cdot 5$이므로 $\kappa_1(40) = 4$, $\kappa_2(40) = 3$이고 $40 = \pi(4, 3)$이다. 그래서 $(4, 40) = f^3_3$이고, 자리수는 $\kappa_1(40) - 1 = 3$이다. $7 = 2^0 \cdot 7$이므로 $\kappa_1(7) = 1$, $\kappa_2(7) = 4$이고 $(4, 7) = f^0_4$이며 자리수는 $0$, 곧 상수 기호이다. 1차 언어의 (2)에 의해 이 쓰는 방법은 하나뿐이다.

3. $12 = 2^2 \cdot 3$이므로 $\kappa_1(12) = 3 \ge 2$, $\kappa_2(12) = 2$이고 $(5, 12) = R^2_2$이며 자리수는 $2$이다. $10 = 2^1 \cdot 5$이므로 $\kappa_1(10) = 2 \ge 2$, $\kappa_2(10) = 3$이고 $(5, 10) = R^1_3$이며 자리수는 $1$이다.
:::

:::exercise[산술의 언어의 논리식 하나를 읽기]
상수 기호 $\dot{0} = f^0_1$, 한 자리 함수 기호 $\dot{s} = f^1_1$, 두 자리 함수 기호 $\dot{+} = f^2_1$, $\dot{\times} = f^2_2$, 두 자리 관계 기호 $\dot{<} = R^2_1$의 언어 $L_A = \{\dot{0}, \dot{s}, \dot{+}, \dot{\times}, \dot{<}\}$(6단원에서 산술의 언어라 부른다)에서 길이 $14$인 기호열
$$
\begin{aligned}
A = \langle &\forall, x_1, {\to}, \dot{<}, x_1, x_2, \exists, \\
&x_2, {\doteq}, \dot{+}, x_1, \dot{s}, x_2, \dot{0} \rangle
\end{aligned}
$$
를 생각한다.

1. $A$가 $L_A$-논리식임을 보이고, 화면 표기로 적어라.
2. $\operatorname{FV}(A)$, $\operatorname{cq}(A)$, $\operatorname{Sub}_{L_A}(A)$를 구하라.
3. $A$에서 맨 끝의 기호 $\dot{0}$을 뺀 길이 $13$인 기호열을 $A'$이라 하자. $A'$의 무게 $W(A')$을 구하고, $A'$이 $L_A$-논리식도 $L_A$-항도 아님을 보여라.
4. $A(\dot{0}/x_2)$와 $A(\dot{0}/x_1)$을 구하라.
:::

:::solution
1. [[term-and-first-order-formula|항과 1차 논리식]]의 (2)의 만드는 규칙을 차례로 쓴다. $t_1 = \dot{s}\, x_2$와 $t_2 = \dot{+}\, x_1\, t_1$은 $L_A$-항이다($\dot{s}$는 한 자리, $\dot{+}$는 두 자리). $\dot{0}$은 상수 기호이므로 $\langle \dot{0} \rangle$도 항이다. 그래서
   $$
   C_0 = {\doteq}\, t_2\, \dot{0}, \qquad B_1 = \dot{<}\, x_1\, x_2
   $$
   는 원자 $L_A$-논리식이고, $C = \exists x_2\, C_0$, $B = {\to}\, B_1\, C$, $A = \forall x_1\, B$가 차례로 $L_A$-논리식이다. 이 마지막 기호열을 기호마다 적으면 위의 $A$이다. 같은 항목의 (7)의 줄임말로
   $$
   \begin{aligned}
   A = \forall x_1 \bigl(&x_1 \mathrel{\dot{<}} x_2 \\
   &\to \exists x_2\, (x_1 \mathbin{\dot{+}} \dot{s}(x_2)) \doteq \dot{0}\bigr)
   \end{aligned}
   $$
   이다. [[unique-readability-of-first-order-formulas|1차 논리식의 유일한 읽기]]의 (6)에 의해 $A$를 이렇게 나누는 방법은 이것 하나뿐이다.

2. [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)에 의해 $\operatorname{FV}(B_1) = \{x_1, x_2\}$, $\operatorname{FV}(C_0) = \operatorname{FV}(t_2) \cup \operatorname{FV}(\dot{0}) = \{x_1, x_2\}$이다. 정의식으로
   $$
   \begin{aligned}
   \operatorname{FV}(C) &= \{x_1, x_2\} - \{x_2\} \\
   &= \{x_1\}, \\
   \operatorname{FV}(B) &= \{x_1, x_2\} \cup \{x_1\} \\
   &= \{x_1, x_2\}, \\
   \operatorname{FV}(A) &= \{x_1, x_2\} - \{x_1\} \\
   &= \{x_2\}
   \end{aligned}
   $$
   이다. $x_2$는 $C$ 안에서는 묶여 있지만 $B_1$에 자유롭게 나오므로 $A$의 자유변수이다.

   [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (5)에 의해 $\operatorname{cq}(B_1) = \operatorname{cq}(C_0) = 0$, $\operatorname{cq}(C) = 1$, $\operatorname{cq}(B) = 0 + 1 + 1 = 2$, $\operatorname{cq}(A) = 3$이다. $A$에 나오는 $\forall$, ${\to}$, $\exists$를 센 것과 같다.

   같은 항목의 (6)에 의해
   $$
   \operatorname{Sub}_{L_A}(A) = \{A, B, B_1, C, C_0\}
   $$
   이다. 다섯 기호열의 길이가 $14$, $12$, $3$, $8$, $6$으로 서로 다르므로 원소는 $5$개이고, 같은 (6)의 상한 $2 \operatorname{cq}(A) + 1 = 7$보다 작다.

3. 유일한 읽기의 무게 $W$에서 변수와 $\dot{0}$은 $-1$, $\dot{s}$는 $0$, $\dot{+}$와 $\dot{<}$는 $1$, $\forall$, $\exists$, ${\to}$, $\doteq$는 $1$이다. $A$에는 $\forall$, ${\to}$, $\dot{<}$, $\exists$, $\doteq$, $\dot{+}$가 하나씩(무게 합 $6$), 변수가 여섯 번, $\dot{0}$이 한 번(무게 합 $-7$), $\dot{s}$가 한 번 나오므로 $W(A) = -1$이고, 이것은 유일한 읽기의 (1)과 맞는다. [[string-of-symbols|기호열]]의 (8)에 의해 $W(A) = W(A') + W(\langle \dot{0} \rangle) = W(A') - 1$이므로 $W(A') = 0$이다. 유일한 읽기의 (1)에 의해 $L_A$-논리식과 $L_A$-항의 무게는 $-1$이므로 $A'$은 어느 쪽도 아니다.

4. [[substitution-of-closed-terms|닫힌 항의 대입]]의 정의식을 쓴다. $x_1 \ne x_2$이므로 $A(\dot{0}/x_2) = \forall x_1\, B(\dot{0}/x_2)$이고 $B(\dot{0}/x_2) = (B_1(\dot{0}/x_2) \to C(\dot{0}/x_2))$이다. 원자 논리식에서는 항마다 대입하므로 $B_1(\dot{0}/x_2) = x_1 \mathrel{\dot{<}} \dot{0}$이고, $C$는 $\exists x_2$로 시작하므로 $C(\dot{0}/x_2) = C$이다. 그래서
   $$
   \begin{aligned}
   &A(\dot{0}/x_2) \\
   &= \forall x_1 \bigl(x_1 \mathrel{\dot{<}} \dot{0} \\
   &\qquad \to \exists x_2\, (x_1 \mathbin{\dot{+}} \dot{s}(x_2)) \doteq \dot{0}\bigr)
   \end{aligned}
   $$
   이고, 닫힌 항의 대입의 (3)에 의해 $\operatorname{FV}(A(\dot{0}/x_2)) = \{x_2\} - \{x_2\} = \emptyset$이므로 $L_A$-문장이다. 한편 $x_1 \notin \operatorname{FV}(A)$이므로 같은 항목의 (4)에 의해 $A(\dot{0}/x_1) = A$이다. $x_1$은 $A$에 세 번 나오지만 모두 $\forall x_1$에 묶여 있다.
:::

:::exercise[두 변수에 차례로 대입하기]
$M$이 어휘이고 $t$, $u$가 닫힌 $M$-항이며 $x$, $y$가 변수라 하자.

1. $x \ne y$이면 모든 $M$-항 $s$에서 $s(t/x)(u/y) = s(u/y)(t/x)$이고, 모든 $M$-논리식 $A$에서 $A(t/x)(u/y) = A(u/y)(t/x)$임을 보여라.
2. $x = y$이면 1이 성립하지 않을 수 있음을, 산술의 언어 $L_A$와 $A = (x_1 \doteq x_1)$, $t = \dot{0}$, $u = \dot{s}(\dot{0})$으로 보여라.
:::

:::solution
1. [[substitution-of-closed-terms|닫힌 항의 대입]]의 (1), (2)에 의해 $s(t/x)$는 $M$-항, $A(t/x)$는 $M$-논리식이므로 두 번째 대입이 정해진다. 또 같은 (1)에 의해 닫힌 항 $r$에서 $r(t/x) = r$, $r(u/y) = r$이다.

   *항.* [[term-and-first-order-formula|항과 1차 논리식]]의 (2)의 항에 대한 귀납을 쓴다. $s = \langle x \rangle$이면 $s(t/x)(u/y) = t(u/y) = t$이고, $x \ne y$이므로 $s(u/y)(t/x) = \langle x \rangle(t/x) = t$이다. $s = \langle y \rangle$이면 같은 방법으로 양쪽이 모두 $u$이다. $s$가 $x$도 $y$도 아닌 변수 $z$의 $\langle z \rangle$이면 양쪽이 모두 $\langle z \rangle$이다. $s = f s_1 \dots s_k$이고 각 $s_i$에서 등식이 성립하면, 대입의 정의식에 의해
   $$
   \begin{aligned}
   &s(t/x)(u/y) \\
   &= f\, s_1(t/x)(u/y) \dots \\
   &\qquad s_k(t/x)(u/y) \\
   &= f\, s_1(u/y)(t/x) \dots \\
   &\qquad s_k(u/y)(t/x) \\
   &= s(u/y)(t/x)
   \end{aligned}
   $$
   이다.

   *논리식.* 같은 항목의 (2)의 논리식에 대한 귀납을 쓴다. $\bot$은 두 대입에서 그대로이다. 원자 논리식 $R s_1 \dots s_k$와 ${\doteq}\, s_1 s_2$는 항마다 대입하므로 항의 경우에서 나온다. $\neg A$와 $(A \ast B)$는 정의식과 귀납 가정에서 나온다. 양화 논리식 $Q z A$에서 $A$에 대해 등식이 성립한다고 하자.
   - $z \ne x$이고 $z \ne y$이면 양쪽이 모두 $Q z\, A(t/x)(u/y) = Q z\, A(u/y)(t/x)$이다.
   - $z = x$이면 $(Q x A)(t/x) = Q x A$이므로 왼쪽은 $(Q x A)(u/y) = Q x\, A(u/y)$이다($x \ne y$). 오른쪽은 $(Q x\, A(u/y))(t/x) = Q x\, A(u/y)$이다. 두 쪽이 같다.
   - $z = y$이면 같은 방법으로 양쪽이 모두 $Q y\, A(t/x)$이다.

   따라서 모든 $M$-논리식에서 등식이 성립한다.

2. $t = \dot{0}$과 $u = \dot{s}(\dot{0})$은 닫힌 $L_A$-항이다. 대입의 정의식에 의해 $A(t/x_1) = (\dot{0} \doteq \dot{0})$이고 이것은 문장이므로 닫힌 항의 대입의 (4)에 의해 $A(t/x_1)(u/x_1) = (\dot{0} \doteq \dot{0})$이다. 같은 방법으로 $A(u/x_1)(t/x_1) = (\dot{s}(\dot{0}) \doteq \dot{s}(\dot{0}))$이다. 앞의 것은 길이 $3$, 뒤의 것은 길이 $5$인 기호열이므로 [[string-of-symbols|기호열]]의 (1)에 의해 서로 다르다. 같은 변수에 두 번 대입하면 처음 대입한 항만 남는다.
:::

:::exercise[항의 길이의 홀짝]
1. $M$이 어휘이고 $M$의 항 기호의 자리수가 모두 $0$이거나 $2$라 하자. 모든 $M$-항의 길이가 홀수임을 보여라.
2. 1에서 자리수가 $1$인 항 기호를 허락하면 결론이 성립하지 않을 수 있음을 보여라.
:::

:::solution
1. [[term-and-first-order-formula|항과 1차 논리식]]의 (2)의 항에 대한 귀납을 쓴다. 변수 $x$에서 $\langle x \rangle$의 길이는 $1$로 홀수이다. $f$가 $M$의 항 기호이고 $k = \operatorname{ar}(f)$라 하자. $k = 0$이면 $f t_1 \dots t_k = \langle f \rangle$의 길이는 $1$이다. $k = 2$이고 $M$-항 $t_1$, $t_2$의 길이가 홀수 $2m_1 + 1$, $2m_2 + 1$이면, [[string-of-symbols|기호열]]의 (3)에 의해 길이는 이어 붙인 기호열의 길이의 합이므로
   $$
   \begin{aligned}
   &\operatorname{len}(f t_1 t_2) \\
   &= 1 + (2m_1 + 1) + (2m_2 + 1) \\
   &= 2(m_1 + m_2 + 1) + 1
   \end{aligned}
   $$
   이고 홀수이다. 가정에 의해 다른 자리수는 없으므로 귀납이 끝난다. 예컨대 산술의 언어에서 $\dot{s}$를 뺀 어휘 $\{\dot{0}, \dot{+}, \dot{\times}\}$가 그런 어휘이다.

2. 산술의 언어 $L_A$의 한 자리 함수 기호 $\dot{s}$로 만든 $L_A$-항 $\dot{s}\, x_1 = \langle \dot{s}, x_1 \rangle$의 길이는 $2$이다. 1의 귀납에서 $k = 1$인 경우는 길이 $1 + (2m_1 + 1)$이 짝수가 되어 홀짝을 지키지 못한다.
:::

:::exercise[닫힌 항이 하나뿐인 언어의 문장]
$c = f^0_1$, $R = R^2_1$로 두고 $L = \{c, R\}$이라 하자.

1. $\mathrm{CTrm}_L$을 구하라.
2. 원자 $L$-논리식 가운데 $L$-문장인 것이 정확히 $\bot$, $R(c, c)$, $c \doteq c$의 셋임을 보여라.
3. 그런데도 $\mathrm{Sent}_L$이 가산 무한임을, 문장을 무한히 많이 적어 보여라.
:::

:::solution
1. [[first-order-language|1차 언어]]의 (2)에 의해 $c$는 상수 기호이고 $R$은 관계 기호이므로, $L$의 항 기호는 $c$ 하나뿐이고 그 자리수는 $0$이다. [[formulas-of-countable-language-are-countable|가산 언어의 논리식은 가산 개이다]]의 (4)의 (ii)에 의해 $\mathrm{CTrm}_L = \{\langle c \rangle\}$이다.

2. [[term-and-first-order-formula|항과 1차 논리식]]의 정의에 의해 원자 $L$-논리식은 $\bot$, $R t_1 t_2$, ${\doteq}\, t_1 t_2$($t_1$, $t_2$는 $L$-항) 가운데 하나이다. [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)에 의해 이것이 문장인 것은 정확히 $\bot$이거나 $t_1$, $t_2$가 모두 닫힌 항일 때이고, 1에 의해 그때 $t_1 = t_2 = \langle c \rangle$이다. 그래서 원자 $L$-문장은 $\bot$, $R c c$, ${\doteq}\, c c$뿐이다. 세 기호열은 첫째 기호가 $\bot$, $R$, $\doteq$로 서로 다르므로([[first-order-language|1차 언어]]의 (1)) 정확히 세 개이다.

3. 자연수 $n$마다 $g(n) = \forall x_n\, \bot$으로 두면, 자유롭게 나오는 변수와 문장의 (5)에 의해 $g(n)$은 $L$-문장이다. $n \ne m$이면 1차 언어의 (1)에 의해 $x_n \ne x_m$이므로 $g(n)$과 $g(m)$은 둘째 기호가 달라 서로 다른 기호열이다. 그래서 $g : \mathbb{N} \to \mathrm{Sent}_L$은 단사이고, 가산 언어의 논리식은 가산 개이다의 (2)에 의해 $\mathrm{Sent}_L$은 가산 무한이다. 닫힌 항과 원자 문장이 유한 개여도 연결사와 양화사로 문장을 얼마든지 만들 수 있다.
:::
