---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "Relations and Functions 절, Definition depth 와 그 뒤의 연습문제(깊이와 기호의 개수를 구조적 귀납으로 비교하기), content/methods/induction/relations.tex:114–122, 170–179 — 문제 '논리식의 깊이'와 같은 발상(깊이를 최댓값에 1을 더하는 재귀로 정의하고 다른 크기와 귀납으로 비교한다. 출처는 nice term 의 깊이가 기호의 개수보다 작다는 것)"
added: 2026-12-16
---

:::exercise[한 논리식을 기호열로 적고 세기]
$A = \neg ((p_1 \to p_2) \lor \neg p_3)$라 하자.

1. $A$를 폴란드 표기의 기호열로 적고 길이를 구하라.
2. 길이가 $0, 1, \dots, 7$인 $A$의 앞부분의 무게를 차례로 구하라.
3. $\operatorname{cn}(A)$, $\operatorname{Sub}(A)$, $\operatorname{PV}(A)$를 구하고, $|\operatorname{Sub}(A)|$를 $2\operatorname{cn}(A) + 1$과 비교하라.
:::

:::solution
1. [[propositional-formula|명제 논리식]]의 정의에서 $(B \to C)$는 기호열 $\to B C$이고 $(B \lor C)$는 $\lor B C$이며 $\neg B$는 $\langle \neg \rangle \frown B$이다. 안쪽부터 적으면 $(p_1 \to p_2)$는 ${\to}\,p_1\,p_2$, $\neg p_3$은 ${\neg}\,p_3$, $((p_1 \to p_2) \lor \neg p_3)$은 ${\lor}\,{\to}\,p_1\,p_2\,{\neg}\,p_3$이므로
   $$
   A = {\neg}\,{\lor}\,{\to}\,p_1\,p_2\,{\neg}\,p_3
   $$
   이다. 명제 논리식의 (3)의 길이 공식으로 $\operatorname{len}({\to}\,p_1\,p_2) = 1 + 1 + 1 = 3$, $\operatorname{len}(\neg p_3) = 2$, $\operatorname{len}({\lor}\,{\to}\,p_1\,p_2\,{\neg}\,p_3) = 1 + 3 + 2 = 6$이고 $\operatorname{len}(A) = 7$이다.

2. [[unique-readability-of-propositional-formulas|명제 논리식의 유일한 읽기]]의 무게 $W$는 [[string-of-symbols|기호열]]의 (8)에 의해 $W(\varepsilon) = 0$이고 기호 하나를 뒤에 붙일 때마다 그 기호의 값 $c$(원자 기호 $-1$, $\neg$은 $0$, 두 자리 연결사 $1$)가 더해진다. $A$의 기호를 차례로 붙이면 길이 $0$부터 $7$까지의 앞부분의 무게는
   $$
   0,\ 0,\ 1,\ 2,\ 1,\ 0,\ 0,\ -1
   $$
   이다. 진앞부분(길이 $0$–$6$)의 무게는 모두 $0$ 이상이고 전체의 무게는 $-1$이어서 유일한 읽기의 (1), (2)와 맞는다.

3. [[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]의 (4)로 $\operatorname{cn}((p_1 \to p_2)) = 0 + 0 + 1 = 1$, $\operatorname{cn}(\neg p_3) = 1$, $\operatorname{cn}(((p_1 \to p_2) \lor \neg p_3)) = 1 + 1 + 1 = 3$이고 $\operatorname{cn}(A) = 4$이다.

   [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 $\operatorname{Sub}$의 정의식으로 $\operatorname{Sub}((p_1 \to p_2)) = \{p_1, p_2, (p_1 \to p_2)\}$, $\operatorname{Sub}(\neg p_3) = \{p_3, \neg p_3\}$이므로, $\operatorname{Sub}(A)$의 원소는 $p_1$, $p_2$, $p_3$, $(p_1 \to p_2)$, $\neg p_3$, $((p_1 \to p_2) \lor \neg p_3)$, $A$이다. 이 일곱 기호열은 서로 다르다. 길이가 $1, 1, 1, 3, 2, 6, 7$이고 길이가 $1$인 셋은 하나뿐인 기호 $p_1$, $p_2$, $p_3$이 서로 다르기 때문이다(기호열의 (1)). 따라서 $|\operatorname{Sub}(A)| = 7$이고, 같은 항목의 (1)의 상한 $2 \cdot 4 + 1 = 9$보다 작다. 같은 항목의 $\operatorname{PV}$의 정의식으로 $\operatorname{PV}(A) = \operatorname{PV}((p_1 \to p_2)) \cup \operatorname{PV}(p_3) = \{p_1, p_2, p_3\}$이다.
:::

:::exercise[세 기호열의 판정]
다음 기호열이 명제 논리식인지 판정하고, 논리식이면 보통 표기로 적어라.

1. $s_1 = \langle \to, \land, p_1, \neg, p_2, \lor, p_3, p_1 \rangle$
2. $s_2 = \langle \land, \lor, p_1, p_2, p_3, p_1 \rangle$
3. $s_3 = \langle \lor, p_1, p_2, \land, p_3 \rangle$
:::

:::solution
1. 논리식이다. [[propositional-formula|명제 논리식]]의 (1)에 의해 $p_1$, $p_2$, $p_3$은 논리식이고, 차례로 $\neg p_2 = \langle \neg, p_2 \rangle$, $(p_1 \land \neg p_2) = \langle \land, p_1, \neg, p_2 \rangle$, $(p_3 \lor p_1) = \langle \lor, p_3, p_1 \rangle$이 논리식이다. 다시 (1)에 의해
   $$
   ((p_1 \land \neg p_2) \to (p_3 \lor p_1))
   $$
   이 논리식이고, 이것은 $\langle \to \rangle \frown \langle \land, p_1, \neg, p_2 \rangle \frown \langle \lor, p_3, p_1 \rangle$이므로 [[string-of-symbols|기호열]]의 (3)의 (vi)에 의해 $s_1$과 같다.

2. 논리식이 아니다. [[unique-readability-of-propositional-formulas|명제 논리식의 유일한 읽기]]의 무게로 $W(s_2) = 1 + 1 - 1 - 1 - 1 - 1 = -2$인데, 같은 항목의 (1)에 의해 논리식의 무게는 $-1$이다.

3. 논리식이 아니다. 무게는 $W(s_3) = 1 - 1 - 1 + 1 - 1 = -1$이어서 (1)로는 걸러지지 않는다. 그러나 $s_3$의 길이 $3$인 앞부분 $\langle \lor, p_1, p_2 \rangle$은 $s_3$과 길이가 달라 진앞부분이고([[string-of-symbols|기호열]]의 (5)의 (i)) 무게가 $1 - 1 - 1 = -1 < 0$이다. $s_3$이 논리식이라면 유일한 읽기의 (2)에 의해 이 무게가 $0$ 이상이어야 한다.
:::

:::exercise[작은 알파벳 위의 짧은 논리식의 개수]
알파벳의 기호 가운데 $\bot$, $p_1$, $\neg$, $\land$, $\lor$, $\to$의 여섯 개만 나오는 기호열을 생각한다.

1. 이런 기호열 가운데 길이가 $3$인 것은 몇 개인가?
2. 그 가운데 논리식은 몇 개인가? 길이가 $1$인 논리식과 길이가 $2$인 논리식의 개수도 구하라.
:::

:::solution
$Y = \{\bot, p_1, \neg, \land, \lor, \to\}$라 하자. [[propositional-formula|명제 논리식]]에서 이 여섯 기호는 서로 다르므로 $Y$는 원소를 $6$개 갖는다. [[string-of-symbols|기호열]]의 (9)에 의해 이 여섯 기호만 나오는 기호열은 $Y^*$의 원소이다.

1. [[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열 전체는 가산]]의 (4)에 의해 길이가 $3$인 $Y$ 위의 기호열 전체는 원소를 $6^3 = 216$개 갖는다.

2. 아래에서 $a$, $b$는 $\bot$이나 $p_1$이다. $\neg B$나 $(B \ast C)$가 $Y^*$의 원소이면 기호열의 (6)에 의해 $B$와 $C$에 나오는 기호도 그 기호열에 나오므로 $B$, $C$도 $Y^*$의 원소이다(기호열의 (9)). 명제 논리식의 (3)으로 길이에 따라 꼴을 정한다. 논리식 $A$는 원자이면 길이가 $1$, $\neg B$이면 $\operatorname{len}(B) + 1$, $(B \ast C)$이면 $1 + \operatorname{len}(B) + \operatorname{len}(C) \ge 3$이다.

   - 길이 $1$: 원자 논리식뿐이고, $Y$의 기호만 쓰면 $\bot$과 $p_1$의 $2$개이다.
   - 길이 $2$: $(B \ast C)$는 길이가 $3$ 이상이므로 $\neg B$이고 $\operatorname{len}(B) = 1$이다. 그래서 $\neg \bot$, $\neg p_1$의 $2$개이다.
   - 길이 $3$: $\neg B$이면 $\operatorname{len}(B) = 2$이므로 $B$는 앞의 둘 가운데 하나이고 $\langle \neg, \neg, a \rangle$ 꼴이다. $(B \ast C)$이면 $\operatorname{len}(B) + \operatorname{len}(C) = 2$이고 둘 다 $1$ 이상이므로 둘 다 원자이며 $\langle \ast, a, b \rangle$ 꼴이다.

   거꾸로 이 꼴의 기호열은 명제 논리식의 (1)에 의해 모두 논리식이다. 길이 $3$의 꼴은 $\langle \neg, \neg, a \rangle$가 $2$개, $\ast$를 셋 가운데 하나로 하고 $a$, $b$를 고른 $\langle \ast, a, b \rangle$가 $3 \cdot 2 \cdot 2 = 12$개로 모두 $14$개를 적을 수 있다. 기호열의 (2)에 의해 자리마다의 값이 하나라도 다르면 다른 기호열이므로 이 $14$개는 서로 다르다. 따라서 길이 $3$인 논리식은 $14$개이고, 216개의 기호열 가운데 나머지 $202$개는 논리식이 아니다.
:::

:::exercise[나오는 명제 변수의 개수와 연결사의 개수]
1. 모든 논리식 $A$에서 $|\operatorname{PV}(A)| \le \operatorname{cn}(A) + 1$임을 보여라.
2. 연결사의 개수가 $3$이고 등호가 성립하는 논리식과, 연결사의 개수가 $3$이고 $|\operatorname{PV}(A)| = 1$인 논리식을 하나씩 들어라.
:::

:::solution
1. [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 (5)에 의해 $\operatorname{PV}(A)$는 유한집합이므로 $|\operatorname{PV}(A)|$가 정해진다. [[propositional-formula|명제 논리식]]의 (2)의 귀납법으로 보인다.

   - 원자 논리식: $\operatorname{PV}(\bot) = \emptyset$은 [[finite-set]]의 (F2)에 의해 원소가 $0$개이고, $\operatorname{PV}(p_n) = \{p_n\}$은 $1$을 $p_n$으로 보내는 $\{1\}$에서의 전단사가 있으므로 같은 항목의 정의에 의해 원소가 $1$개이다. 또 [[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]의 (4)에 의해 $\operatorname{cn} = 0$이므로 둘 다 $\le 0 + 1$이다.
   - $\neg A$: $\operatorname{PV}(\neg A) = \operatorname{PV}(A)$이므로 귀납 가정에 의해 $|\operatorname{PV}(\neg A)| \le \operatorname{cn}(A) + 1 < \operatorname{cn}(A) + 2 = \operatorname{cn}(\neg A) + 1$이다.
   - $(A \ast B)$: [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)에 의해 $|\operatorname{PV}(A) \cup \operatorname{PV}(B)| = |\operatorname{PV}(A)| + |\operatorname{PV}(B)| - |\operatorname{PV}(A) \cap \operatorname{PV}(B)|$이고 교집합의 원소의 개수는 $0$ 이상이므로
     $$
     \begin{aligned}
     &|\operatorname{PV}((A \ast B))| \\
     &\quad \le |\operatorname{PV}(A)| + |\operatorname{PV}(B)| \\
     &\quad \le \operatorname{cn}(A) + \operatorname{cn}(B) + 2 \\
     &\quad = \operatorname{cn}((A \ast B)) + 1
     \end{aligned}
     $$
     이다.

2. $(((p_1 \land p_2) \land p_3) \land p_4)$는 연결사의 개수가 $1 + 1 + 1 = 3$이고 $\operatorname{PV}$가 $\{p_1, p_2, p_3, p_4\}$여서 원소가 $4 = 3 + 1$개이다. $\neg \neg \neg p_1$은 연결사의 개수가 $3$이고 $\operatorname{PV}(\neg \neg \neg p_1) = \operatorname{PV}(p_1) = \{p_1\}$이다.
:::

:::exercise[길이만큼의 형성열]
1. 모든 논리식 $A$에 길이가 $\operatorname{len}(A)$인 $A$의 형성열이 있음을 보여라.
2. $A = \neg ((p_1 \to p_2) \lor \neg p_3)$에 대하여 1의 방법으로 만든 형성열을 적어라.
3. 길이가 $\operatorname{len}(A)$보다 짧은 $A$의 형성열이 있는 논리식 $A$를 하나 들어라.
:::

:::solution
1. [[propositional-formula|명제 논리식]]의 (2)의 귀납법으로, "길이가 $\operatorname{len}(s)$인 $s$의 형성열이 있다"는 성질을 보인다.

   - 원자 논리식 $A$: [[formation-sequence|명제 논리식의 형성열]]의 (1)의 (i)에 의해 $\langle A \rangle$는 형성열이고 마지막 항이 $A$이다. 길이는 $1$이고 명제 논리식의 (3)의 (i)에 의해 $\operatorname{len}(A) = 1$이다.
   - $\neg A$: 귀납 가정의 $A$의 형성열 $\sigma$에 대하여 형성열의 (4)에 의해 $\sigma \frown \langle \neg A \rangle$는 $\neg A$의 형성열이다. [[string-of-symbols|기호열]]의 (3)의 (i)에 의해 그 길이는 $\operatorname{len}(A) + 1$이고, 이것은 명제 논리식의 (3)의 (ii)에 의해 $\operatorname{len}(\neg A)$이다.
   - $(A \ast B)$: 귀납 가정의 $A$의 형성열 $\sigma$와 $B$의 형성열 $\tau$에 대하여 형성열의 (4)에 의해 $\sigma \frown \tau \frown \langle \ast A B \rangle$는 $(A \ast B)$의 형성열이고, 그 길이 $\operatorname{len}(A) + \operatorname{len}(B) + 1$은 명제 논리식의 (3)의 (iii)에 의해 $\operatorname{len}((A \ast B))$이다.

2. 1의 세 경우를 안쪽부터 따르면 $(p_1 \to p_2)$의 형성열은 $\langle p_1, p_2, (p_1 \to p_2) \rangle$, $\neg p_3$의 형성열은 $\langle p_3, \neg p_3 \rangle$이고, $A$의 형성열은
   $$
   \begin{aligned}
   \langle &p_1,\ p_2,\ (p_1 \to p_2), \\
   &p_3,\ \neg p_3, \\
   &((p_1 \to p_2) \lor \neg p_3),\ A \rangle
   \end{aligned}
   $$
   이다. 길이는 $7 = \operatorname{len}(A)$이다.

3. $A = (p_1 \land p_1)$이면 $\operatorname{len}(A) = 3$이다. $\langle p_1, (p_1 \land p_1) \rangle$은 형성열의 (1)에 의해 형성열이다. 첫째 항은 원자이고, 둘째 항은 $j = k = 1$로 (1)의 (iii)을 만족하기 때문이다. 길이는 $2$이다. 1의 방법은 같은 재료 $p_1$의 형성열을 두 번 이어 붙여 $\langle p_1, p_1, (p_1 \land p_1) \rangle$을 만든다.
:::

:::exercise[논리식의 깊이]
[[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]의 (3)으로, $d(\bot) = d(p_n) = 0$, $d(\neg A) = d(A) + 1$이고, 두 자리 연결사 $\ast$마다 $d((A \ast B))$는 $d(A) \ge d(B)$이면 $d(A) + 1$, 그렇지 않으면 $d(B) + 1$인 함수 $d : \mathrm{Frm} \to \mathbb{Z}$를 정한다. $d(A)$를 $A$의 **깊이**라 하자.

1. 모든 논리식 $A$에서 $d(A) \ge 0$이고 $d(A) \le \operatorname{cn}(A)$임을 보여라.
2. 모든 논리식 $A$에서 $d(A) + 1 \le |\operatorname{Sub}(A)|$임을 보여라.
3. $((p_1 \land p_2) \lor (p_3 \land p_4))$와 $\neg \neg \neg p_1$의 깊이, 연결사의 개수, 부분논리식의 개수를 구하라.
:::

:::solution
$d$는 명제 논리식 위의 재귀의 (3)에서 $Y = \mathbb{Z}$, $y_\bot = 0$, $v(p_n) = 0$, $N(y) = y + 1$로 두고, $M_\ast(y, y')$를 $y \ge y'$이면 $y + 1$, 그렇지 않으면 $y' + 1$로 둔 함수이다. 어느 경우든 $M_\ast(y, y') \ge y + 1$이고 $M_\ast(y, y') \ge y' + 1$이다. 아래는 모두 [[propositional-formula|명제 논리식]]의 (2)의 귀납법이다.

1. 원자 논리식이면 $d = 0 = \operatorname{cn}$이다. $\neg A$이면 귀납 가정에 의해 $0 \le d(A) + 1 = d(\neg A) \le \operatorname{cn}(A) + 1 = \operatorname{cn}(\neg A)$이다. $(A \ast B)$이면 $d((A \ast B))$는 $d(A) + 1$이나 $d(B) + 1$이므로 $0$ 이상이다. 명제 논리식 위의 재귀의 (4)에 의해 $\operatorname{cn}(B) \ge 0$이므로 $d(A) + 1 \le \operatorname{cn}(A) + \operatorname{cn}(B) + 1 = \operatorname{cn}((A \ast B))$이고, 같은 까닭으로 $d(B) + 1 \le \operatorname{cn}((A \ast B))$이다.

2. [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 (1)에 의해 부분논리식의 집합은 모두 유한집합이다. 원자 논리식이면 $\operatorname{Sub}(A) = \{A\}$이므로 $|\operatorname{Sub}(A)| = 1 = d(A) + 1$이다.

   $\neg A$: 같은 항목의 (3)에 의해 $\operatorname{Sub}(A)$의 원소는 길이가 $\operatorname{len}(A)$ 이하이고 $\operatorname{len}(\neg A) = \operatorname{len}(A) + 1$이므로 $\neg A \notin \operatorname{Sub}(A)$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해
   $$
   \begin{aligned}
   &|\operatorname{Sub}(\neg A)| \\
   &\quad = |\operatorname{Sub}(A)| + 1 \\
   &\quad \ge d(A) + 2 = d(\neg A) + 1
   \end{aligned}
   $$
   이다.

   $(A \ast B)$: 같은 까닭으로 $(A \ast B) \notin \operatorname{Sub}(A)$이므로 $\operatorname{Sub}(A) \cup \{(A \ast B)\}$는 원소를 $|\operatorname{Sub}(A)| + 1$개 갖고, 이것은 $\operatorname{Sub}((A \ast B))$의 부분집합이다. [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $|\operatorname{Sub}((A \ast B))| \ge |\operatorname{Sub}(A)| + 1 \ge d(A) + 2$이다. $B$에 대해서도 같이 $|\operatorname{Sub}((A \ast B))| \ge d(B) + 2$이다. $d((A \ast B)) + 1$은 $d(A) + 2$나 $d(B) + 2$이므로 $|\operatorname{Sub}((A \ast B))| \ge d((A \ast B)) + 1$이다.

3. $A = ((p_1 \land p_2) \lor (p_3 \land p_4))$이면 $d((p_1 \land p_2)) = d((p_3 \land p_4)) = 1$이고 $d(A) = 2$, $\operatorname{cn}(A) = 3$이다. $\operatorname{Sub}(A)$는 $p_1$, $p_2$, $p_3$, $p_4$, $(p_1 \land p_2)$, $(p_3 \land p_4)$, $A$의 $7$개이다(길이와 기호로 서로 다르다). 그래서 $3 \le 7$이고 1의 부등식은 등호가 아니다. $\neg \neg \neg p_1$이면 깊이와 연결사의 개수가 둘 다 $3$이고 부분논리식은 $p_1$, $\neg p_1$, $\neg \neg p_1$, $\neg \neg \neg p_1$의 $4$개여서, 1과 2의 부등식이 모두 등호이다.
:::

:::exercise[닫힌 두 부분집합의 합집합]
$X = \Sigma^*$ 위에서 [[propositional-formula|명제 논리식]]의 연산 $o_\neg$, $o_\land$, $o_\lor$, $o_\to$를 생각하고, $S_1 = \operatorname{Clo}_{R_o}(\{\langle p_1 \rangle\})$, $S_2 = \operatorname{Clo}_{R_o}(\{\langle p_2 \rangle\})$라 하자. $S_1$과 $S_2$는 이 연산들에 대해 닫혀 있지만 $S_1 \cup S_2$는 닫혀 있지 않음을 보여라.
:::

:::solution
[[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (2)에 의해 $S_1$, $S_2$는 $R_o$에 대해 닫혀 있고, 같은 항목의 (7)에 의해 이것은 연산 $o$에 대해 닫혀 있다는 것과 같다. 또 (1)에 의해 $\langle p_1 \rangle \in S_1$, $\langle p_2 \rangle \in S_2$이다.

$T = \{s \in \Sigma^* : p_2 \text{가 } s \text{에 나오지 않는다}\}$라 하자. [[string-of-symbols|기호열]]의 (6)에 의해 $\langle p_1 \rangle$에 나오는 기호는 $p_1$뿐이고 $p_1 \ne p_2$이므로 $\langle p_1 \rangle \in T$이다. $s, t \in T$이면, 같은 (6)에 의해 $\neg s = \langle \neg \rangle \frown s$에 나오는 기호는 $\neg$이거나 $s$에 나오는 기호이고, $\ast s t$에 나오는 기호는 $\ast$이거나 $s$나 $t$에 나오는 기호이다. $\neg$과 $\ast$는 $p_2$와 다른 기호이므로 $\neg s \in T$, $\ast s t \in T$이다. 따라서 $T$는 $\{\langle p_1 \rangle\}$을 포함하고 연산 $o$에 대해 닫혀 있으며, 닫힘의 (3)과 (7)에 의해 $S_1 \subseteq T$이다. 같은 방법으로 $S_2 \subseteq T'$이다. 여기서 $T'$은 $p_1$이 나오지 않는 기호열 전체이다.

이제 $\langle p_1 \rangle$과 $\langle p_2 \rangle$는 $S_1 \cup S_2$의 원소인데, $o_\land(\langle \langle p_1 \rangle, \langle p_2 \rangle \rangle) = (p_1 \land p_2) = \langle \land, p_1, p_2 \rangle$에는 $p_2$가 나오므로 $T$의 원소가 아니어서 $S_1$의 원소가 아니고, $p_1$이 나오므로 $S_2$의 원소도 아니다. 그래서 $S_1 \cup S_2$는 닫힘의 (7)의 조건을 만족하지 않는다. 닫힌 두 부분집합의 교집합은 늘 닫혀 있지만 합집합은 그렇지 않을 수 있다.
:::
