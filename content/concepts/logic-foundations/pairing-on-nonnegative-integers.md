---
title: 0 이상인 정수의 짝짓기
title_en: Pairing on the Nonnegative Integers
aliases: [짝짓기 함수, 짝짓기의 역, pairing function, unpairing, pair left right]
kind: definition
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: ℕ × ℕ 과 ℕ 의 전단사 π 를 한 칸씩 옮겨, 0 이상인 정수의 순서쌍 (a, b) 에 수 pair(a, b) = 2^a(2b + 1) − 1 을 대응시키는 전단사와 그 두 역 left, right 를 정한다. pair 는 두 인자 각각에 대해 순증가하고 값이 두 인자보다 작지 않으며, pair, left, right 는 모두 원시 재귀 함수이다.
requires: [pairing-of-natural-numbers, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, bounded-minimization, primitive-recursive-function-examples, power-of-a-real-number, injective-surjective-bijective, function, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "The Beta Function Lemma 절, 원시 재귀 없이 정의할 수 있는 함수의 목록, content/incompleteness/representability-in-q/beta-function.tex:118–133; Sequences 절, content/computability/recursive-functions/sequences.tex:12–36; Other Recursions 절, other-recursions.tex:12; An Alternative Pairing Function 절, explain 과 Example, content/sets-functions-relations/size-of-sets/pairing-alt.tex:13–100"
    checked: original
    note: "출처의 Sequences 절은 유한열을 소수 거듭제곱의 곱 p_0^{a_0+1}⋯p_k^{a_k+1} 로 부호화하고(sequences.tex:15–25), Other Recursions 절 첫 문장은 'Using pairing and sequencing' 이라고 쓴다(other-recursions.tex:12). 출처의 The Beta Function Lemma 절은 짝짓기 함수로 칸토어의 J(x, y) = ½[(x+y)(x+y+1)] + x 를 쓰고(beta-function.tex:127), 그 두 역을 K(z) = μx ≤ z[∃y ≤ z (z = J(x, y))], L(z) = μy ≤ z[∃x ≤ z (z = J(x, y))] 로 정의한다(131–132행). 이 항목의 pair 는 J 와 다른 함수이고 pairing-of-natural-numbers 의 π 를 한 칸씩 옮긴 것이다. 출처 An Alternative Pairing Function 절의 Example 은 h(n, m) = 2^n(2m + 1) − 1 을 ℕ² 의 짝짓기 함수로 들고(pairing-alt.tex:86–92), 그 앞의 explain 은 2^n(2m + 1) 이 양의 정수에 대응시키므로 1 을 빼서 0 에서 시작하게 한다고 적는다(70–83행). 이 h 는 이 항목의 pair 와 같은 함수이다. 출처는 그 절에서 이것이 짝짓기 함수(pairing.tex:51–56 의 정의로는 단사 함수)라는 것을 explain(13–84행)의 표로 설명하고 따로 증명하지 않는다. 예시 '짝의 처음 몇 값'은 그 표(42–68행)와 같은 대상이고, 출처가 계산한 h(0, 0) = 0, h(1, 2) = 9(94–100행)는 예시의 0 = pair(0, 0), 9 = pair(1, 2) 와 같다. (4)에서 left, right 를 유계 최소화로 쓰는 식은 출처의 K, L 과 같은 꼴이다. 출처는 그 목록에서 K, L 이 원시 재귀 없이 정의된다는 것을 '보일 수 있다'고만 적는다(124–126행)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 부호의 계산과 출처 위치를 원문으로 확인"
updated: 2026-12-17
---

:::statement
짝짓기 함수 $\pi : \mathbb{N} \times \mathbb{N} \to \mathbb{N}$, $\pi(k, l) = 2^{k-1}(2l - 1)$과 그 역의 성분 $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이다. $k$자리 함수·관계, 원시 재귀 함수·관계, $\operatorname{Comp}_n$, $\operatorname{Proj}^k_i$, $\operatorname{Succ}$, $\operatorname{add}$, $\operatorname{mult}$, $\operatorname{pred}$, 유계 한정, $\mu z \le y\, [\dots]$는 [[primitive-recursive-function|원시 재귀 함수]], [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]], [[primitive-recursive-relation|원시 재귀 관계]], [[bounded-minimization|유계 최소화]]의 것이다. 아래에서 $a, a', b, b', m \in \mathbb{Z}_{\ge 0}$이다.

**짝짓기와 그 역.** $a + 1$, $b + 1$, $m + 1$은 자연수이므로 다음과 같이 정한다.
$$
\begin{aligned}
\operatorname{pair}(a, b) &= \pi(a + 1, b + 1) - 1, \\
\operatorname{left}(m) &= \kappa_1(m + 1) - 1, \\
\operatorname{right}(m) &= \kappa_2(m + 1) - 1
\end{aligned}
$$
$\operatorname{pair}(a, b)$를 $a$와 $b$의 **짝**이라 하고, $\operatorname{left}(m)$, $\operatorname{right}(m)$을 $m$의 **왼쪽 성분**, **오른쪽 성분**이라 한다.

다음이 성립한다.

1. (값) $\operatorname{pair}(a, b) = 2^a(2b + 1) - 1$이고, $\operatorname{pair}(a, b)$, $\operatorname{left}(m)$, $\operatorname{right}(m)$은 $0$ 이상인 정수이다.
2. (전단사) $(a, b)$에서 값이 $\operatorname{pair}(a, b)$인 함수 $\mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$은 전단사이고, 모든 $a$, $b$, $m$에서
   $$
   \begin{gathered}
   \operatorname{pair}(\operatorname{left}(m), \operatorname{right}(m)) = m, \\
   \operatorname{left}(\operatorname{pair}(a, b)) = a, \\
   \operatorname{right}(\operatorname{pair}(a, b)) = b
   \end{gathered}
   $$
   이다. 특히 $\operatorname{pair}(a, b) = m$인 것은 정확히 $a = \operatorname{left}(m)$이고 $b = \operatorname{right}(m)$일 때이다.
3. (크기)
   - (i) $a \le \operatorname{pair}(a, b)$이고 $b \le \operatorname{pair}(a, b)$이다. 따라서 $\operatorname{left}(m) \le m$이고 $\operatorname{right}(m) \le m$이다.
   - (ii) $a < a'$이면 $\operatorname{pair}(a, b) < \operatorname{pair}(a', b)$이고, $b < b'$이면 $\operatorname{pair}(a, b) < \operatorname{pair}(a, b')$이다. 따라서 $a \le a'$이고 $b \le b'$이면 $\operatorname{pair}(a, b) \le \operatorname{pair}(a', b')$이다.
   - (iii) $\operatorname{pair}(0, 0) = 0$이고 $\operatorname{left}(0) = \operatorname{right}(0) = 0$이다.
4. (원시 재귀성) $\operatorname{pair}$는 $2$자리 원시 재귀 함수이고, $\operatorname{left}$와 $\operatorname{right}$는 $1$자리 원시 재귀 함수이다. 또
   $$
   \begin{aligned}
   \operatorname{left}(m) &= \mu a \le m\, [R_1(m, a)], \\
   \operatorname{right}(m) &= \mu b \le m\, [R_2(m, b)]
   \end{aligned}
   $$
   이다. 여기서 $R_1(m, a)$는 $\exists b \le m\, (\operatorname{pair}(a, b) = m)$이고 $R_2(m, b)$는 $\exists a \le m\, (\operatorname{pair}(a, b) = m)$인 원시 재귀인 $2$자리 관계이다.
:::

:::english
The pairing function $\pi : \mathbb{N} \times \mathbb{N} \to \mathbb{N}$, $\pi(k, l) = 2^{k-1}(2l - 1)$, and the components $\kappa_1$, $\kappa_2$ of its inverse are as in "a bijection between ℕ × ℕ and ℕ". $k$-place functions and relations, primitive recursive functions and relations, $\operatorname{Comp}_n$, $\operatorname{Proj}^k_i$, $\operatorname{Succ}$, $\operatorname{add}$, $\operatorname{mult}$, $\operatorname{pred}$, bounded quantifiers and $\mu z \le y\, [\dots]$ are as in "primitive recursive function", "addition, multiplication, powers and truncated subtraction are primitive recursive", "primitive recursive relation" and "bounded minimization". Below, $a, a', b, b', m \in \mathbb{Z}_{\ge 0}$.

**Pairing and its inverse.** Since $a + 1$, $b + 1$, $m + 1$ are natural numbers, we set $\operatorname{pair}(a, b) = \pi(a + 1, b + 1) - 1$, $\operatorname{left}(m) = \kappa_1(m + 1) - 1$ and $\operatorname{right}(m) = \kappa_2(m + 1) - 1$. We call $\operatorname{pair}(a, b)$ the **pair** of $a$ and $b$, and $\operatorname{left}(m)$, $\operatorname{right}(m)$ the **left component** and **right component** of $m$.

The following hold.

1. (Values) $\operatorname{pair}(a, b) = 2^a(2b + 1) - 1$, and $\operatorname{pair}(a, b)$, $\operatorname{left}(m)$, $\operatorname{right}(m)$ are nonnegative integers.
2. (Bijection) The function $\mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$ with value $\operatorname{pair}(a, b)$ at $(a, b)$ is a bijection, and for all $a$, $b$, $m$ we have $\operatorname{pair}(\operatorname{left}(m), \operatorname{right}(m)) = m$, $\operatorname{left}(\operatorname{pair}(a, b)) = a$ and $\operatorname{right}(\operatorname{pair}(a, b)) = b$. In particular $\operatorname{pair}(a, b) = m$ exactly when $a = \operatorname{left}(m)$ and $b = \operatorname{right}(m)$.
3. (Size)
   - (i) $a \le \operatorname{pair}(a, b)$ and $b \le \operatorname{pair}(a, b)$. Hence $\operatorname{left}(m) \le m$ and $\operatorname{right}(m) \le m$.
   - (ii) If $a < a'$ then $\operatorname{pair}(a, b) < \operatorname{pair}(a', b)$, and if $b < b'$ then $\operatorname{pair}(a, b) < \operatorname{pair}(a, b')$. Hence $a \le a'$ and $b \le b'$ imply $\operatorname{pair}(a, b) \le \operatorname{pair}(a', b')$.
   - (iii) $\operatorname{pair}(0, 0) = 0$ and $\operatorname{left}(0) = \operatorname{right}(0) = 0$.
4. (Primitive recursiveness) $\operatorname{pair}$ is a $2$-place primitive recursive function, and $\operatorname{left}$ and $\operatorname{right}$ are $1$-place primitive recursive functions. Moreover $\operatorname{left}(m) = \mu a \le m\, [R_1(m, a)]$ and $\operatorname{right}(m) = \mu b \le m\, [R_2(m, b)]$, where $R_1(m, a)$ is $\exists b \le m\, (\operatorname{pair}(a, b) = m)$ and $R_2(m, b)$ is $\exists a \le m\, (\operatorname{pair}(a, b) = m)$; these are primitive recursive $2$-place relations.
:::

## 직관

[[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 $\pi$는 자연수 $m$을 "$2$로 몇 번 나뉘는가"와 "남은 홀수"로 쪼개어 두 수를 꺼냅니다. 이 강의는 $0$부터 세므로, 두 인자와 값을 모두 한 칸씩 옮겨 $0$ 이상인 정수끼리의 전단사로 만든 것이 $\operatorname{pair}$입니다. $m + 1 = 2^a(2b + 1)$로 쓸 때 $a$가 왼쪽 성분, $b$가 오른쪽 성분입니다.

수 두 개를 수 하나에 담을 수 있으면, 두 자리 이상의 정보를 한 자리 함수의 인자나 값으로 넘길 수 있습니다. 유한열의 부호는 이것을 되풀이해 만들고, 그때 쓰는 것이 (2)의 "되돌릴 수 있다"와 (3)의 "성분은 짝보다 크지 않다"입니다. (3)의 (i) 덕분에 성분을 찾을 때 $m$ 이하만 뒤지면 되고, (4)가 바로 그 유계 탐색입니다.

## 성질의 증명

:::proof
[[primitive-recursive-function|원시 재귀 함수]]를 "PRF", [[primitive-recursive-relation|원시 재귀 관계]]를 "PRR", [[bounded-minimization|유계 최소화]]를 "BM", [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]를 "짝짓기"로 줄여 번호를 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z7), (L1), (L2)로 다룬다. 거듭제곱의 성질은 [[power-of-a-real-number|실수의 거듭제곱]]의 번호로 인용한다.

**(1)** $\pi(a + 1, b + 1) = 2^{a}(2(b + 1) - 1) = 2^a(2b + 1)$이므로 첫 등식이 나온다. 짝짓기에 의해 $\pi$, $\kappa_1$, $\kappa_2$의 값은 자연수, 곧 $1$ 이상인 정수이므로(Z1) $1$을 뺀 값은 $0$ 이상인 정수이다.

**(2)** 단사: $\operatorname{pair}(a, b) = \operatorname{pair}(a', b')$이면 $\pi(a + 1, b + 1) = \pi(a' + 1, b' + 1)$이고, 짝짓기의 (1)에 의해 $\pi$가 단사이므로 $a + 1 = a' + 1$, $b + 1 = b' + 1$, 곧 $a = a'$, $b = b'$이다. 짝짓기의 (1)의 등식에서
$$
\begin{aligned}
&\operatorname{pair}(\operatorname{left}(m), \operatorname{right}(m)) \\
&\quad = \pi(\kappa_1(m + 1), \kappa_2(m + 1)) - 1 \\
&\quad = (m + 1) - 1 = m
\end{aligned}
$$
이므로 전사이고, 따라서 [[injective-surjective-bijective|단사, 전사, 전단사]]의 뜻으로 전단사이다. 또 $\operatorname{left}(\operatorname{pair}(a, b)) = \kappa_1(\pi(a + 1, b + 1)) - 1 = (a + 1) - 1 = a$이고 $\operatorname{right}$도 같다. 마지막 문장: $\operatorname{pair}(a, b) = m$이면 방금 보인 등식에서 $a = \operatorname{left}(m)$, $b = \operatorname{right}(m)$이고, 거꾸로 그렇다면 첫 등식에서 $\operatorname{pair}(a, b) = m$이다.

**(3)** (i) 짝짓기의 (4)에 의해 $a + 1 \le \pi(a + 1, b + 1)$이고 $b + 1 \le \pi(a + 1, b + 1)$이므로 양변에서 $1$을 빼면 된다. $m = \operatorname{pair}(\operatorname{left}(m), \operatorname{right}(m))$을 여기에 넣으면 둘째 문장이 나온다.

(ii) 거듭제곱의 (6)의 (iv)에 의해 $1 < 2$에서 $0$ 이상인 모든 정수 $n$에 대해 $2^n < 2^{n+1}$이다. 그래서 $a' - a$에 대한 귀납법으로 $a < a'$이면 $2^a < 2^{a'}$이다($a' = a + 1$이면 방금 본 부등식이고, $2^a < 2^{a'}$이면 $2^a < 2^{a'} < 2^{a' + 1}$이다). $2b + 1 > 0$을 곱하면 $2^a(2b + 1) < 2^{a'}(2b + 1)$이고, (1)에 의해 $1$을 빼면 첫 부등식이다. $b < b'$이면 $2b + 1 < 2b' + 1$이고 거듭제곱의 (6)의 (i)에 의해 $2^a > 0$이므로 곱하면 둘째 부등식이다. 마지막 문장은 두 부등식을 차례로 쓰면 된다($a = a'$이나 $b = b'$이면 그쪽은 등식이다).

(iii) 거듭제곱의 정의에서 $2^0 = 1$이므로 (1)에 의해 $\operatorname{pair}(0, 0) = 1 \cdot 1 - 1 = 0$이고, (2)의 마지막 문장에 의해 $\operatorname{left}(0) = 0$, $\operatorname{right}(0) = 0$이다.

**(4)** [[primitive-recursive-function-examples|원시 재귀 함수의 예]]의 (1)의 $1$자리 함수, 곧 $y$에서의 값이 $2^y$인 함수를 $p$로 쓰자. $E = \operatorname{Comp}_2(p, \operatorname{Proj}^2_1)$, $T = \operatorname{Comp}_2(\operatorname{add}, \operatorname{Proj}^2_2, \operatorname{Proj}^2_2)$, $O = \operatorname{Comp}_2(\operatorname{Succ}, T)$로 두면 $E(a, b) = 2^a$, $O(a, b) = 2b + 1$이고, PRF의 (4)에 의해 원시 재귀 함수이다. $2^a(2b + 1) \ge 1$이므로 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (4)의 $\operatorname{pred}$로 $1$을 빼면 (1)에 의해
$$
\begin{aligned}
\operatorname{pair} &= \operatorname{Comp}_2(\operatorname{pred}, M), \\
M &= \operatorname{Comp}_2(\operatorname{mult}, E, O)
\end{aligned}
$$
이고(두 $2$자리 함수의 값이 모두 같으므로 PRF의 (1)), PRF의 (4)에 의해 원시 재귀 함수이다.

PRR의 (6)에 의해 $\operatorname{pair}$의 그래프 $G = \{\langle a, b, m \rangle : \operatorname{pair}(a, b) = m\}$는 원시 재귀인 $3$자리 관계이다. PRR의 (3)에 의해 인자를 바꾼 $Q_1 = \{\langle m, a, b \rangle : G(a, b, m)\}$, $Q_2 = \{\langle m, b, a \rangle : G(a, b, m)\}$은 원시 재귀인 $3$자리 관계이고, PRR의 (4)의 마지막 문장을 상한 $\operatorname{Proj}^2_1$(값 $m$)로 쓰면 $R_1 = \{\langle m, a \rangle : \exists b \le m\, Q_1(m, a, b)\}$, $R_2 = \{\langle m, b \rangle : \exists a \le m\, Q_2(m, b, a)\}$는 원시 재귀인 $2$자리 관계이다.

$m$을 고정하자. (3)의 (i)에 의해 $\operatorname{left}(m) \le m$, $\operatorname{right}(m) \le m$이고 (2)에 의해 $\operatorname{pair}(\operatorname{left}(m), \operatorname{right}(m)) = m$이므로 $R_1(m, \operatorname{left}(m))$이다. 거꾸로 $R_1(m, a)$이면 어떤 $b$에서 $\operatorname{pair}(a, b) = m$이므로 (2)의 마지막 문장에 의해 $a = \operatorname{left}(m)$이다. 곧 $R_1(m, a)$인 수는 $\operatorname{left}(m)$ 하나뿐이고 그것이 $m$ 이하이다. BM의 (5)를 상한 $\operatorname{Proj}^1_1$로 쓰면 $R_1(m, a)$인 가장 작은 $a$, 곧 $\operatorname{left}(m)$은 $\mu a \le m\, [R_1(m, a)]$와 같고, $\operatorname{left}$는 원시 재귀 함수이다. $\operatorname{right}$와 $R_2$도 같다.
:::

## 예시와 반례

:::example[짝의 처음 몇 값]
(1)의 식 $\operatorname{pair}(a, b) = 2^a(2b + 1) - 1$로 계산하면 $m = 0, 1, \dots, 11$을 짝으로 갖는 $(a, b)$는 다음과 같습니다.
$$
\begin{aligned}
0 &= \operatorname{pair}(0, 0), & 6 &= \operatorname{pair}(0, 3), \\
1 &= \operatorname{pair}(1, 0), & 7 &= \operatorname{pair}(3, 0), \\
2 &= \operatorname{pair}(0, 1), & 8 &= \operatorname{pair}(0, 4), \\
3 &= \operatorname{pair}(2, 0), & 9 &= \operatorname{pair}(1, 2), \\
4 &= \operatorname{pair}(0, 2), & 10 &= \operatorname{pair}(0, 5), \\
5 &= \operatorname{pair}(1, 1), & 11 &= \operatorname{pair}(2, 1)
\end{aligned}
$$
예를 들어 $m = 11$이면 $m + 1 = 12 = 2^2 \cdot 3$이므로 $\operatorname{left}(11) = 2$, $\operatorname{right}(11) = 1$입니다. 짝수 $m$에서는 $m + 1$이 홀수이므로 왼쪽 성분이 $0$이고 오른쪽 성분은 $m / 2$입니다.
:::

:::counterexample[$\operatorname{pair}(1, 0)$의 값]
(3)의 (i)은 $a \le \operatorname{pair}(a, b)$를 말할 뿐 $a < \operatorname{pair}(a, b)$를 말하지 않습니다. 실제로 $\operatorname{pair}(1, 0) = 2 \cdot 1 - 1 = 1$이어서 짝이 왼쪽 성분과 같고, $\operatorname{pair}(0, 0) = 0$은 두 성분과 같습니다. 그래서 "짝은 성분보다 엄밀히 크다"를 쓰고 싶을 때는 짝에 $1$을 더해야 합니다. 유한열의 부호가 짝에 $1$을 더해 만드는 까닭 가운데 하나가 이것입니다.
:::

## 확인 질문

:::check[$\operatorname{left}(23)$과 $\operatorname{right}(23)$은?]
$23 + 1 = 24 = 2^3 \cdot 3$이고 $3 = 2 \cdot 1 + 1$이므로 $\operatorname{left}(23) = 3$, $\operatorname{right}(23) = 1$입니다. 검산하면 $\operatorname{pair}(3, 1) = 8 \cdot 3 - 1 = 23$입니다.
:::

:::check[$\operatorname{pair}(a, b) = 0$인 쌍은?]
(3)의 (iii)에 의해 $\operatorname{pair}(0, 0) = 0$이고, (2)에 의해 $\operatorname{pair}$는 단사이므로 $(0, 0)$ 하나뿐입니다.
:::
