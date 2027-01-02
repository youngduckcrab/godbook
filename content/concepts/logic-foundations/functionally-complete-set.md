---
title: 함수적으로 완전한 연산의 집합
title_en: Functionally Complete Sets of Operations
aliases: [함수적 완전성, 완전한 연산의 집합, functional completeness, functionally complete set, universal set of gates]
kind: theorem
field: logic-foundations
msc: ["06E30", "03B05"]
level: undergrad
summary: 변수에서 시작해 정해진 연산만 거듭 적용하여 모든 불 함수를 만들 수 있으면 그 연산의 집합을 완전하다고 한다. 그리고와 아니다, 또는과 아니다, 조건문과 상수 0은 각각 완전하고, 다른 집합이 완전한지는 이미 아는 연산을 만들 수 있는지로 판정한다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, mathematical-induction, conditional-statement, string-of-symbols, closure-under-operations, structural-induction, boolean-algebra, laws-of-boolean-algebra, order-of-a-boolean-algebra, boolean-function, minterm-and-maxterm, minterm-and-maxterm-normal-forms]
proof: full
sources:
  - ref: barak-introduction-tcs
    loc: "#genstraight-lineprogs, lec_03_computation.md:1080–1086, #IZOcircuits, lec_03_computation.md:1095–1104, #ornotex, lec_03_computation.md:1148–1150; #circuit-univ-alt-thm과 그 증명, lec_03a_computing_every_function.md:660–705"
    checked: original
    note: "출처는 정해진 연산만 쓰는 프로그램으로 NAND를 계산할 수 있으면 그 연산의 집합이 universal하다고 정의한다. 이 항목은 모든 불 함수를 만들 수 있다는 것을 정의로 삼고, 프로그램 대신 연산에 대한 닫힘으로 적는다. 출처도 변수 하나짜리 상수함수 ZERO와 ONE을 연산으로 세고, 입력이 없는 연산으로 두어도 된다고 각주에 적는다. {OR, NOT}이 완전하다는 것은 출처의 연습문제이다. {AND, OR, NOT}으로 모든 함수를 만드는 방법은 마지막 출처의 것과 같다."
  - ref: open-logic-project-text
    loc: "Structural Induction 절, content/methods/induction/structural-induction.tex:11–42; Inductive Definitions 절, Definition Nice terms와 그 뒤의 설명, content/methods/induction/inductive-definitions.tex:41–73"
    checked: original
    note: "규칙으로 만든 대상 전체에 대한 명제를 만든 규칙을 따라 증명하는 방법이다. (2)의 증명에 쓴다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "3.3절, S33.xml:104"
    checked: original
    note: "출처는 명제를 만드는 연산에 조건문과 쌍조건문을 넣지 않은 까닭으로 둘 다 나머지 연산으로 적을 수 있다는 것을 들고, 논리합도 논리곱과 부정으로 적을 수 있어 없어도 된다고 적는다. 몇 개의 연산으로 나머지를 만드는 이 항목의 방법과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
불 대수 $\mathrm{BF}_n$, 점, 변수 $x_i$는 [[boolean-function|불 함수의 불 대수]]의 것이다. 아래에서 $n$, $r$는 $1$ 이상인 정수이다.

**불 함수를 연산으로 쓰기.** $\omega \in \mathrm{BF}_r$이고 $g_1, \dots, g_r \in \mathrm{BF}_n$일 때, 점 $a \in \{0, 1\}^n$에서의 값이
$$
\omega(g_1(a), \dots, g_r(a))
$$
인 $\mathrm{BF}_n$의 원소를 $\omega(g_1, \dots, g_r)$로 쓴다. 다음 이름을 쓴다.
$$
\begin{aligned}
\mathrm{AND} &= x_1 \wedge x_2 \in \mathrm{BF}_2, \\
\mathrm{OR} &= x_1 \vee x_2 \in \mathrm{BF}_2, \\
\mathrm{IMP} &= x_1' \vee x_2 \in \mathrm{BF}_2, \\
\mathrm{NOT} &= x_1' \in \mathrm{BF}_1
\end{aligned}
$$
이고, $\mathrm{ZERO}$와 $\mathrm{ONE}$은 $\mathrm{BF}_1$의 상수함수 $0$과 $1$이다. 그래서 $\mathrm{AND}(f, g) = f \wedge g$, $\mathrm{OR}(f, g) = f \vee g$, $\mathrm{IMP}(f, g) = f' \vee g$, $\mathrm{NOT}(f) = f'$이다. $\mathrm{IMP}$의 표는 [[conditional-statement|조건문]] "$P$이면 $Q$이다"의 진리표이다.

**만들 수 있는 함수.** $\Omega$가 불 함수의 집합이라 하자. 곧 $\Omega$의 원소는 저마다 어떤 $r \ge 1$에서 $\mathrm{BF}_r$의 원소이다. 변수 $x_1, \dots, x_n$을 포함하고 $\Omega$의 모든 연산에 대해 닫힌 $\mathrm{BF}_n$의 부분집합 가운데 가장 작은 것, 곧 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (7)의 뜻으로, 저마다의 $\omega \in \Omega \cap \mathrm{BF}_r$($r \ge 1$)에 대하여 $\langle g_1, \dots, g_r \rangle$에 $\omega(g_1, \dots, g_r)$를 대응시키는 연산들에 대한 $\{x_1, \dots, x_n\}$의 닫힘을 $[\Omega]_n$으로 쓴다. 변수에서 시작하여 $\Omega$의 연산을 유한 번 적용해 얻는 함수 전체의 집합이다.

**완전하다.** $\Omega$가 **함수적으로 완전하다**(functionally complete), 줄여서 **완전하다**는 것은 정확히 모든 $n \ge 1$에서 $[\Omega]_n = \mathrm{BF}_n$일 때이다.

상수는 거저 주어지지 않는다. 상수함수를 쓰려면 그것을 만들거나 $\mathrm{ZERO}$, $\mathrm{ONE}$을 $\Omega$에 넣어야 한다.

다음이 성립한다. $\Omega$와 $\Omega^*$는 불 함수의 집합이다.

1. (만드는 규칙)
   - (i) $x_1, \dots, x_n \in [\Omega]_n$이고, $\omega \in \Omega \cap \mathrm{BF}_r$이고 $g_1, \dots, g_r \in [\Omega]_n$이면 $\omega(g_1, \dots, g_r) \in [\Omega]_n$이다.
   - (ii) $T \subseteq \mathrm{BF}_n$이 $x_1, \dots, x_n$을 원소로 갖고, 모든 $r \ge 1$과 $\omega \in \Omega \cap \mathrm{BF}_r$와 $g_1, \dots, g_r \in T$에서 $\omega(g_1, \dots, g_r) \in T$이면, $[\Omega]_n \subseteq T$이다.
   - (iii) $\omega \in \Omega \cap \mathrm{BF}_r$이면 $\omega \in [\Omega]_r$이다.
2. (대입) $h \in [\Omega]_r$이고 $g_1, \dots, g_r \in [\Omega]_n$이면 $h(g_1, \dots, g_r) \in [\Omega]_n$이다.
3. (갈아 끼우기) 모든 $r \ge 1$과 모든 $\omega \in \Omega \cap \mathrm{BF}_r$에서 $\omega \in [\Omega^*]_r$이면, 모든 $n \ge 1$에서 $[\Omega]_n \subseteq [\Omega^*]_n$이다. 특히 이때 $\Omega$가 완전하면 $\Omega^*$도 완전하고, $\Omega \subseteq \Omega^*$이고 $\Omega$가 완전하면 $\Omega^*$도 완전하다.
4. (완전한 집합) $\{\mathrm{AND}, \mathrm{OR}, \mathrm{NOT}\}$, $\{\mathrm{AND}, \mathrm{NOT}\}$, $\{\mathrm{OR}, \mathrm{NOT}\}$, $\{\mathrm{IMP}, \mathrm{ZERO}\}$은 모두 완전하다.
5. (판정) $\Omega$가 완전한 것은 정확히 $\mathrm{NOT} \in [\Omega]_1$이고 $\mathrm{AND} \in [\Omega]_2$일 때이다. $\mathrm{AND}$ 대신 $\mathrm{OR}$을 써도 같다.
:::

:::english
The Boolean algebra $\mathrm{BF}_n$, points and the variables $x_i$ are as defined earlier. Below, $n$ and $r$ are integers $\ge 1$.

**Using Boolean functions as operations.** For $\omega \in \mathrm{BF}_r$ and $g_1, \dots, g_r \in \mathrm{BF}_n$, we write $\omega(g_1, \dots, g_r)$ for the element of $\mathrm{BF}_n$ whose value at a point $a \in \{0, 1\}^n$ is
$$
\omega(g_1(a), \dots, g_r(a)) .
$$
We use the following names:
$$
\begin{aligned}
\mathrm{AND} &= x_1 \wedge x_2 \in \mathrm{BF}_2, \\
\mathrm{OR} &= x_1 \vee x_2 \in \mathrm{BF}_2, \\
\mathrm{IMP} &= x_1' \vee x_2 \in \mathrm{BF}_2, \\
\mathrm{NOT} &= x_1' \in \mathrm{BF}_1,
\end{aligned}
$$
and $\mathrm{ZERO}$ and $\mathrm{ONE}$ are the constant functions $0$ and $1$ in $\mathrm{BF}_1$. Thus $\mathrm{AND}(f, g) = f \wedge g$, $\mathrm{OR}(f, g) = f \vee g$, $\mathrm{IMP}(f, g) = f' \vee g$ and $\mathrm{NOT}(f) = f'$. The table of $\mathrm{IMP}$ is the truth table of the conditional "if $P$ then $Q$".

**Functions that can be built.** Let $\Omega$ be a set of Boolean functions; that is, each element of $\Omega$ belongs to $\mathrm{BF}_r$ for some $r \ge 1$. We write $[\Omega]_n$ for the smallest subset of $\mathrm{BF}_n$ that contains the variables $x_1, \dots, x_n$ and is closed under all operations in $\Omega$, that is, for the closure of $\{x_1, \dots, x_n\}$ under the operations that assign $\omega(g_1, \dots, g_r)$ to $\langle g_1, \dots, g_r \rangle$, one for each $\omega \in \Omega \cap \mathrm{BF}_r$ with $r \ge 1$. It is the set of all functions obtained from the variables by applying operations in $\Omega$ finitely many times.

**Complete.** $\Omega$ is **functionally complete**, or **complete** for short, precisely when $[\Omega]_n = \mathrm{BF}_n$ for every $n \ge 1$.

Constants are not given for free. To use a constant function one must either build it or put $\mathrm{ZERO}$ or $\mathrm{ONE}$ into $\Omega$.

The following hold, where $\Omega$ and $\Omega^*$ are sets of Boolean functions.

1. (building rules)
   - (i) $x_1, \dots, x_n \in [\Omega]_n$, and if $\omega \in \Omega \cap \mathrm{BF}_r$ and $g_1, \dots, g_r \in [\Omega]_n$, then $\omega(g_1, \dots, g_r) \in [\Omega]_n$.
   - (ii) If $T \subseteq \mathrm{BF}_n$ contains $x_1, \dots, x_n$, and $\omega(g_1, \dots, g_r) \in T$ for all $r \ge 1$, $\omega \in \Omega \cap \mathrm{BF}_r$ and $g_1, \dots, g_r \in T$, then $[\Omega]_n \subseteq T$.
   - (iii) If $\omega \in \Omega \cap \mathrm{BF}_r$, then $\omega \in [\Omega]_r$.
2. (substitution) If $h \in [\Omega]_r$ and $g_1, \dots, g_r \in [\Omega]_n$, then $h(g_1, \dots, g_r) \in [\Omega]_n$.
3. (replacement) If $\omega \in [\Omega^*]_r$ for every $r \ge 1$ and every $\omega \in \Omega \cap \mathrm{BF}_r$, then $[\Omega]_n \subseteq [\Omega^*]_n$ for every $n \ge 1$. In particular, if moreover $\Omega$ is complete, then so is $\Omega^*$; and if $\Omega \subseteq \Omega^*$ and $\Omega$ is complete, then so is $\Omega^*$.
4. (complete sets) $\{\mathrm{AND}, \mathrm{OR}, \mathrm{NOT}\}$, $\{\mathrm{AND}, \mathrm{NOT}\}$, $\{\mathrm{OR}, \mathrm{NOT}\}$ and $\{\mathrm{IMP}, \mathrm{ZERO}\}$ are all complete.
5. (criterion) $\Omega$ is complete precisely when $\mathrm{NOT} \in [\Omega]_1$ and $\mathrm{AND} \in [\Omega]_2$. The same holds with $\mathrm{OR}$ in place of $\mathrm{AND}$.
:::

## 직관

부품 상자에 몇 가지 부품이 들어 있고 같은 부품을 몇 번이든 쓸 수 있습니다. 입력선 $x_1, \dots, x_n$을 부품에 꽂고, 부품에서 나온 선을 다시 다른 부품에 꽂아 회로를 만듭니다. 이 상자로 만들 수 있는 회로가 나타내는 함수 전체가 $[\Omega]_n$이고, 입력선이 몇 개이든 모든 함수를 만들 수 있으면 상자 $\Omega$가 완전합니다.

"그리고, 또는, 아니다"가 완전하다는 것은 표준형을 보면 짐작할 수 있습니다. 모든 불 함수가 최소항을 "또는"으로 묶은 것이고, 최소항은 변수와 그 여원을 "그리고"로 묶은 것이기 때문입니다. 하나만 조심하면 됩니다. 늘 $0$인 함수는 묶을 최소항이 하나도 없으므로 $x_1 \wedge x_1'$로 따로 만듭니다.

드 모르간 법칙을 쓰면 부품을 더 줄일 수 있습니다. $f \vee g = (f' \wedge g')'$이므로 "또는"은 "그리고"와 "아니다"로 만들 수 있습니다. 이렇게 부품 하나를 다른 부품들로 만들 수 있으면 상자에서 빼도 됩니다. 이것이 (3)이고, 완전한지를 물을 때마다 표준형까지 돌아가지 않아도 되는 까닭입니다. 이미 완전한 줄 아는 상자의 부품을 모두 만들어 보이면 끝입니다.

회로 자체를 그래프로 다루고 부품의 수를 세는 것은 [[boolean-circuit|불 회로]]에 있습니다. 여기서는 만들 수 있는가만 묻습니다.

## 증명

:::idea
$[\Omega]_n$은 "가장 작은 닫힌 집합"이므로, 그것이 어떤 집합에 들어간다는 것을 보이려면 그 집합이 변수를 갖고 연산에 닫혀 있는지만 보면 됩니다. 완전성은 표준형 하나로 시작해 부품을 갈아 끼우며 옮깁니다.
:::

:::hint
(2)는 $h$를 만든 방법을 따라 구조적 귀납법으로 보입니다. $h$가 변수 $x_j$이면 $h(g_1, \dots, g_r)$는 무엇인가요?
:::

:::hint
(4)에서 $\mathrm{NOT}$을 $\mathrm{IMP}$와 $\mathrm{ZERO}$로 만들려면 "$P$이면 거짓이다"를 생각해 보세요.
:::

:::proof
"닫힘 ($k$)"는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 ($k$)를, "법칙 ($k$)"는 [[laws-of-boolean-algebra|불 대수의 법칙]]의 ($k$)를 가리킨다.

$\omega \in \Omega$의 $r$는 정의역 $\{0, 1\}^r$의 원소의 길이이므로 $\omega$마다 하나로 정해지고, 닫힘 (7)에서 $X = \mathrm{BF}_n$, $\Lambda = \Omega$, $n_\omega = r$로 둔 것이 진술의 연산이다.

**(1)의 증명.** (i)은 닫힘 (1)과 (2)이고, (ii)는 닫힘 (3)이다(연산에 대해 닫혀 있다는 말은 닫힘 (7)로 푼다). (iii) $\mathrm{BF}_r$의 변수 $x_1, \dots, x_r$에 $\omega$를 적용하면 점 $a$에서의 값이 $\omega(x_1(a), \dots, x_r(a)) = \omega(a_1, \dots, a_r) = \omega(a)$이므로 $\omega(x_1, \dots, x_r) = \omega$이고, (i)에 의해 이것은 $[\Omega]_r$의 원소이다.

**(2)의 증명.** $g_1, \dots, g_r \in [\Omega]_n$을 정해 두고, $[\Omega]_r$의 원소 $h$에 대한 명제 "$h(g_1, \dots, g_r) \in [\Omega]_n$"을 [[structural-induction|구조적 귀납법]]으로 보인다.

- 기저 단계: $h = x_j$($1 \le j \le r$)이면 점 $a$에서 $h(g_1, \dots, g_r)$의 값은 $g_j(a)$이므로 $h(g_1, \dots, g_r) = g_j \in [\Omega]_n$이다.
- 재귀 단계: $\omega \in \Omega \cap \mathrm{BF}_s$, $h_1, \dots, h_s \in [\Omega]_r$이고, $k_j = h_j(g_1, \dots, g_r)$가 모두 $[\Omega]_n$의 원소라 하자. $h = \omega(h_1, \dots, h_s)$라 하고 $f = h(g_1, \dots, g_r)$라 하자. 점 $a$에서 $b = (g_1(a), \dots, g_r(a))$로 쓰면
  $$
  \begin{aligned}
  f(a) &= h(b) \\
  &= \omega(h_1(b), \dots, h_s(b)) \\
  &= \omega(k_1(a), \dots, k_s(a))
  \end{aligned}
  $$
  이다. 따라서 $f = \omega(k_1, \dots, k_s)$이고, (1)의 (i)에 의해 $[\Omega]_n$의 원소이다.

**(3)의 증명.** $T = [\Omega^*]_n$에 (1)의 (ii)를 쓴다. $T$는 변수를 원소로 갖고((1)의 (i)), $\omega \in \Omega \cap \mathrm{BF}_r$이고 $g_1, \dots, g_r \in T$이면 $\omega \in [\Omega^*]_r$이므로 (2)에 의해 $\omega(g_1, \dots, g_r) \in T$이다. 따라서 $[\Omega]_n \subseteq [\Omega^*]_n$이다. $\Omega$가 완전하면 $\mathrm{BF}_n = [\Omega]_n \subseteq [\Omega^*]_n \subseteq \mathrm{BF}_n$이므로 $\Omega^*$도 완전하다. $\Omega \subseteq \Omega^*$이면 (1)의 (iii)에 의해 (3)의 가정이 성립한다.

**(4)의 증명.** 먼저 다음을 보인다.

**(가)** $C \subseteq \mathrm{BF}_n$이 $\mathrm{OR}$에 대해 닫혀 있고 $T$가 공집합이 아닌 유한집합이며 $T \subseteq C$이면 $\bigvee T \in C$이다. $\mathrm{AND}$에 대해 닫혀 있으면 $\bigwedge T \in C$이다. $T$의 원소의 개수에 대한 [[mathematical-induction|귀납법]]으로 보인다. $T = \{t\}$이면 $\bigvee T = t \in C$이다. $T$의 원소가 $k + 1$개($k \ge 1$)이면 $t \in T$를 하나 잡을 때 $T_0 = T - \{t\}$의 원소는 $k$개이고([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)), 귀납 가정에 의해 $\bigvee T_0 \in C$이며, $\bigvee T = \bigvee T_0 \vee t \in C$이다([[order-of-a-boolean-algebra|불 대수의 순서]]의 (5)의 (i)과 (ii)). $\bigwedge$에 대해서도 같은 항목의 같은 번호로 $\bigwedge \{t\} = t$이고 $\bigwedge T = \bigwedge T_0 \wedge t$이므로 똑같이 된다.

*$\{\mathrm{AND}, \mathrm{OR}, \mathrm{NOT}\}$.* $\Omega$를 이 집합이라 하고 $C = [\Omega]_n$이라 하자. $C$는 변수를 원소로 갖고 세 연산에 대해 닫혀 있다. $f \in \mathrm{BF}_n$이라 하자. $f = 0$이면 $f = x_1 \wedge x_1' \in C$이다. $f \ne 0$이면 $f = \bigvee \{m_a : f(a) = 1\}$이고 묶는 최소항이 적어도 하나 있다([[minterm-and-maxterm-normal-forms|최소항 표준형과 최대항 표준형]]의 (1)). 최소항 $m_a$는 $x_i$나 $x_i'$인 $C$의 원소 $n$개를 $\wedge$로 묶은 것이고([[minterm-and-maxterm|최소항과 최대항]]) $n \ge 1$이므로 (가)에 의해 $m_a \in C$이다. 다시 (가)에 의해 $f \in C$이다.

*$\{\mathrm{AND}, \mathrm{NOT}\}$.* 드 모르간 법칙에 의해(법칙 (6), (5)) $x_1 \vee x_2 = (x_1' \wedge x_2')'$이므로 $\mathrm{OR}$은 $[\{\mathrm{AND}, \mathrm{NOT}\}]_2$의 원소이다. $\mathrm{AND}$와 $\mathrm{NOT}$은 (1)의 (iii)에 의해 저마다의 자리에 들어 있다. 따라서 (3)에 의해 $\{\mathrm{AND}, \mathrm{NOT}\}$은 완전하다.

*$\{\mathrm{OR}, \mathrm{NOT}\}$.* 같은 법칙에 의해 $x_1 \wedge x_2 = (x_1' \vee x_2')'$이므로 $\mathrm{AND}$는 $[\{\mathrm{OR}, \mathrm{NOT}\}]_2$의 원소이고, 위와 같이 (3)에 의해 완전하다.

*$\{\mathrm{IMP}, \mathrm{ZERO}\}$.* $\Omega$를 이 집합이라 하자. $\mathrm{BF}_1$에서
$$
\mathrm{IMP}(x_1, \mathrm{ZERO}(x_1)) = x_1' \vee 0 = x_1'
$$
이므로 $\mathrm{NOT} \in [\Omega]_1$이다. (2)에 의해 $\mathrm{BF}_2$의 $x_1' = \mathrm{NOT}(x_1)$은 $[\Omega]_2$의 원소이고
$$
\mathrm{IMP}(x_1', x_2) = (x_1')' \vee x_2 = x_1 \vee x_2
$$
이므로 $\mathrm{OR} \in [\Omega]_2$이다. $\{\mathrm{OR}, \mathrm{NOT}\}$이 완전하므로 (3)에 의해 $\Omega$는 완전하다.

**(5)의 증명.** $\Omega$가 완전하면 $[\Omega]_1 = \mathrm{BF}_1$이고 $[\Omega]_2 = \mathrm{BF}_2$이므로 $\mathrm{NOT}$, $\mathrm{AND}$, $\mathrm{OR}$이 모두 들어 있다. 거꾸로 $\mathrm{NOT} \in [\Omega]_1$이고 $\mathrm{AND} \in [\Omega]_2$이면 $\{\mathrm{AND}, \mathrm{NOT}\}$이 완전하므로 (3)에 의해 $\Omega$가 완전하다. $\mathrm{OR}$일 때는 $\{\mathrm{OR}, \mathrm{NOT}\}$을 쓴다.
:::

## 예시와 반례

:::example[조건문과 0으로 그리고를 만들기]
(4)에 의해 $\mathrm{AND}$는 $\mathrm{IMP}$와 $\mathrm{ZERO}$로 만들 수 있습니다. 실제로 만들어 봅시다. $x_1 \wedge x_2 = (x_1' \vee x_2')'$이고 $x_1' \vee x_2' = \mathrm{IMP}(x_1, x_2')$입니다. 여원은 "$\mathrm{IMP}(\,\cdot\,, 0)$"으로 만들므로 차례로
$$
\begin{aligned}
z &= \mathrm{ZERO}(x_1), \\
u &= \mathrm{IMP}(x_2, z), \\
v &= \mathrm{IMP}(x_1, u), \\
w &= \mathrm{IMP}(v, z)
\end{aligned}
$$
라 하면 $w = x_1 \wedge x_2$입니다. 네 점에서 값을 구하면 다음과 같습니다.

| $x_1 x_2$ | $z$ | $u$ | $v$ | $w$ |
|:---:|:---:|:---:|:---:|:---:|
| $00$ | $0$ | $1$ | $1$ | $0$ |
| $01$ | $0$ | $0$ | $1$ | $0$ |
| $10$ | $0$ | $1$ | $1$ | $0$ |
| $11$ | $0$ | $0$ | $0$ | $1$ |
:::

:::example[또는만으로 만들 수 있는 것]
$[\{\mathrm{OR}\}]_2 = \{x_1, x_2, x_1 \vee x_2\}$입니다. $T = \{x_1, x_2, x_1 \vee x_2\}$는 변수를 갖고, 두 원소를 $\vee$로 묶으면 다시 $T$의 원소입니다. 같은 것을 묶으면 그대로이고, 서로 다른 두 원소를 묶으면 언제나 $x_1 \vee x_2$이기 때문입니다. 그래서 (1)의 (ii)에 의해 $[\{\mathrm{OR}\}]_2 \subseteq T$이고, $T$의 원소를 모두 만들 수 있으므로 둘은 같습니다. 2변수 불 함수는 16개이므로 $\{\mathrm{OR}\}$은 완전하지 않습니다.
:::

:::counterexample[아니다만으로는 부족하다]
$\mathrm{NOT}$은 (4)의 세 집합에 들어 있어 중요한 부품이지만 혼자서는 완전하지 않습니다. $T = \{x_1, x_2, x_1', x_2'\} \subseteq \mathrm{BF}_2$는 변수를 갖고 여원에 대해 닫혀 있으므로 $[\{\mathrm{NOT}\}]_2 \subseteq T$입니다. $x_1 \wedge x_2$는 $11$에서만 $1$이고 $T$의 네 함수는 모두 두 점에서 $1$이므로 $\mathrm{AND}$를 만들 수 없습니다. 두 입력을 함께 보는 부품이 없으면 답은 많아야 입력 하나에만 달려 있습니다.
:::

## 확인 질문

:::check[조건문과 아니다의 집합 {IMP, NOT} 은 완전할까요?]
그렇습니다. $\mathrm{IMP}(\mathrm{NOT}(x_1), x_2) = (x_1')' \vee x_2 = x_1 \vee x_2$이므로 $\mathrm{OR}$을 만들 수 있고, $\mathrm{NOT}$은 들어 있습니다. (5)에 의해 완전합니다. 상수 $0$을 따로 넣지 않아도 됩니다.
:::

:::check[x₁ ∧ x₂′ 하나와 ONE 으로 이루어진 집합은 완전할까요?]
완전합니다. $\omega = x_1 \wedge x_2' \in \mathrm{BF}_2$라 합시다. $\omega(\mathrm{ONE}(x_1), x_1) = 1 \wedge x_1' = x_1'$이므로 $\mathrm{NOT}$을 만들 수 있습니다. 그러면 $\omega(x_1, x_2') = x_1 \wedge (x_2')' = x_1 \wedge x_2$로 $\mathrm{AND}$도 만들 수 있으므로 (5)에 의해 완전합니다.
:::
