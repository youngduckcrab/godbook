---
written_by: Claude
status: reviewed
added: 2026-12-16
---

:::exercise[완전한 무모순 집합의 원소 판정]
$\Gamma$는 완전한 무모순 집합이고 $p_1 \in \Gamma$, $\neg p_2 \in \Gamma$이다. 다음 논리식이 $\Gamma$의 원소인지 판정하라. 정해지지 않는 것이 있으면 그 까닭을 보여라.

1. $(p_1 \to p_2)$
2. $(\neg p_1 \lor \neg p_2)$
3. $\neg (p_2 \lor \neg p_1)$
4. $((p_2 \to p_3) \land p_1)$
5. $p_3$
:::

:::solution
아래에서 [[complete-consistent-set-propositional|완전한 무모순 집합]]의 번호를 쓴다. (2)에 의해 $\neg p_2 \in \Gamma$이므로 $p_2 \notin \Gamma$이고, $p_1 \in \Gamma$이므로 $\neg p_1 \notin \Gamma$이다.

1. (6)에 의해 $(p_1 \to p_2) \in \Gamma$인 것은 $p_1 \notin \Gamma$이거나 $p_2 \in \Gamma$일 때인데 둘 다 아니므로 원소가 아니다.
2. $\neg p_2 \in \Gamma$이므로 (5)에 의해 원소이다.
3. $p_2 \notin \Gamma$이고 $\neg p_1 \notin \Gamma$이므로 (5)에 의해 $(p_2 \lor \neg p_1) \notin \Gamma$이고, (2)에 의해 $\neg (p_2 \lor \neg p_1) \in \Gamma$이다.
4. $p_2 \notin \Gamma$이므로 (6)에 의해 $(p_2 \to p_3) \in \Gamma$이고, $p_1 \in \Gamma$이므로 (4)에 의해 원소이다.
5. 가정만으로는 정해지지 않는다. [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)에 의해 $p_1$에서 $T$, $p_2$에서 $F$, $p_3$에서 $T$인 할당 $v$와, $p_1$에서 $T$, $p_2$와 $p_3$에서 $F$인 할당 $w$가 있다. (8)에 의해 $\Gamma_v$와 $\Gamma_w$는 완전한 무모순 집합이다. 진릿값 할당의 (2)의 (ii), (iii)에 의해 둘 다 $p_1$과 $\neg p_2$를 원소로 갖고, $p_3 \in \Gamma_v$, $p_3 \notin \Gamma_w$이다.
:::

:::exercise[린덴바움 구성을 네 단계 따라가기]
$\Gamma = \{(p_1 \lor p_2), \neg p_1\}$이라 하고, [[lindenbaum-lemma-propositional|린덴바움 보조정리]]의 (3)의 구성을
$$
\begin{gathered}
e(1) = p_1, \quad e(2) = (p_2 \to p_3), \\
e(3) = \neg p_2, \quad e(4) = p_3
\end{gathered}
$$
인 전단사 $e : \mathbb{N} \to \mathrm{Frm}$으로 한다고 하자.

1. $\Gamma_2$, $\Gamma_3$, $\Gamma_4$, $\Gamma_5$를 구하라.
2. 이 구성이 주는 $\Gamma^*$에 대해 $v_{\Gamma^*}(p_1)$, $v_{\Gamma^*}(p_2)$, $v_{\Gamma^*}(p_3)$을 구하고, $(p_2 \land p_3) \in \Gamma^*$임을 보여라.
:::

:::solution
아래에서 "구조 (k)"는 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (k)이다. [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)에 의해 $p_1$에서 $F$, $p_2$와 $p_3$에서 $T$인 할당 $v$가 있다. 진릿값 할당의 (2)에 의해 $v$는 $(p_1 \lor p_2)$, $\neg p_1$, $(p_2 \to p_3)$, $\neg \neg p_2$, $p_3$을 모두 만족한다.

1. $\Gamma_1 = \Gamma$이다.
   - $n = 1$: $\Gamma_1 \cup \{p_1\}$은 구조 (1)에 의해 $p_1$을 도출하고 $\neg p_1$을 원소로 가지므로 [[consistency-and-derivability|무모순과 도출 가능성의 관계]]의 (5)에 의해 모순인 집합이다. 그래서 $\Gamma_2 = \Gamma_1 \cup \{\neg p_1\} = \Gamma$이다.
   - $n = 2$: $\Gamma_2 \cup \{(p_2 \to p_3)\}$은 $v$가 만족하므로 [[satisfiable-implies-consistent-propositional|만족가능하면 무모순]]의 (1)에 의해 무모순이고, $\Gamma_3 = \Gamma \cup \{(p_2 \to p_3)\}$이다.
   - $n = 3$: [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (2)의 (iii)과 구조 (2)에 의해 $\Gamma_3 \vdash p_2$이고, 구조 (2)에 의해 $\Gamma_3 \cup \{\neg p_2\} \vdash p_2$이다. 이 집합은 $\neg p_2$를 원소로 가지므로 무모순과 도출 가능성의 관계의 (5)에 의해 모순이고, $\Gamma_4 = \Gamma_3 \cup \{\neg \neg p_2\}$이다.
   - $n = 4$: $\Gamma_4 \cup \{p_3\}$은 $v$가 만족하므로 무모순이고, $\Gamma_5 = \Gamma_4 \cup \{p_3\}$이다.

   정리하면 $\Gamma_5 = \{(p_1 \lor p_2), \neg p_1, (p_2 \to p_3), \neg \neg p_2, p_3\}$이다.

2. 같은 보조정리의 (3)의 (i), (iii)에 의해 $\Gamma_5 \subseteq \Gamma^*$이고 $\Gamma^*$는 완전한 무모순 집합이다. 아래에서 [[complete-consistent-set-propositional|완전한 무모순 집합]]의 번호를 쓴다. $\neg p_1 \in \Gamma^*$이므로 (2)에 의해 $p_1 \notin \Gamma^*$이다. $\Gamma_3 \subseteq \Gamma^*$이므로 1의 $n = 3$과 구조 (2)에 의해 $\Gamma^* \vdash p_2$이고, (1)에 의해 $p_2 \in \Gamma^*$이다. $p_3 \in \Gamma_5 \subseteq \Gamma^*$이다. [[truth-lemma-propositional|진리 보조정리]]의 $v_{\Gamma^*}$의 정의에 의해 $v_{\Gamma^*}(p_1) = F$, $v_{\Gamma^*}(p_2) = T$, $v_{\Gamma^*}(p_3) = T$이고, 완전한 무모순 집합의 (4)에 의해 $(p_2 \land p_3) \in \Gamma^*$이다.
:::

:::exercise[차가 1이거나 4인 자연수를 잇는 그래프]
$V = \mathbb{N}$이고
$$
\begin{aligned}
E = \{&e \in \mathscr{P}(\mathbb{N}) : \text{어떤 } n \in \mathbb{N}\text{에서} \\
&e = \{n, n + 1\}\text{이거나} \\
&e = \{n, n + 4\}\}
\end{aligned}
$$
라 하자.

1. $G = (V, E)$가 가산 그래프이고 $3$-색칠 가능함을 보여라.
2. $G$는 $2$-색칠 가능하지 않음을 보여라.
:::

:::solution
1. $V = \mathbb{N}$은 공집합이 아닌 가산집합이고 $E \subseteq \mathscr{P}(\mathbb{N})$이다. $n \ne n + 1$, $n \ne n + 4$이므로 $E$의 원소는 모두 원소를 $2$개 갖는다. [[countable-graph|가산 그래프와 그 색칠]]의 정의에 의해 $G$는 가산 그래프이다.

   [[division-theorem|나눗셈 정리]]에 의해 자연수 $n$마다 $n = 3q + r$, $0 \le r \le 2$인 정수 $q$, $r$이 하나로 정해진다. $c(n) = r + 1$로 두면 $c : \mathbb{N} \to \{1, 2, 3\}$은 $3$-색칠이다. $\{n, m\} \in E$이고 $c(n) = c(m)$이라 하자. $n = 3q + r$, $m = 3q' + r$이면 $m - n = 3(q' - q)$이다. 그런데 $m - n$은 $1, -1, 4, -4$ 가운데 하나이고, 정수 $k$에 대해 $3k$는 $k \ge 2$이면 $6$ 이상, $k = 1$이면 $3$, $k = 0$이면 $0$, $k \le -1$이면 $-3$ 이하이므로 어느 것과도 같지 않다. 따라서 $c$는 올바르다.

2. $S = \{1, 2, 3, 4, 5\}$라 하면 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{1, 5\}$는 모두 $E$의 원소이고 $S$의 부분집합이어서 $G[S]$의 변이다. $G[S]$의 올바른 $2$-색칠 $d$가 있다고 하자. $a = d(1)$이라 하고 $\{1, 2\}$의 다른 원소를 $b$라 하자. 변의 두 끝은 색이 달라야 하고 색은 $a$, $b$ 둘뿐이므로 변 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$를 차례로 보면 $d(2) = b$, $d(3) = a$, $d(4) = b$, $d(5) = a$이다. 그러면 $d(1) = d(5)$인데 $\{1, 5\}$는 변이므로 모순이다. $G[S]$가 $2$-색칠 가능하지 않으므로 가산 그래프의 (4)의 대우에 의해 $G$도 $2$-색칠 가능하지 않다.
:::

:::exercise[완전한 무모순 집합이 정하는 동치관계]
$\Gamma$는 완전한 무모순 집합이다.

1. 모든 논리식 $A$, $B$에서 $(A \leftrightarrow B) \in \Gamma$인 것은 정확히 "$A \in \Gamma$인 것은 정확히 $B \in \Gamma$일 때"가 성립할 때임을 보여라.
2. $\{(A, B) \in \mathrm{Frm} \times \mathrm{Frm} : (A \leftrightarrow B) \in \Gamma\}$가 $\mathrm{Frm}$ 위의 동치관계임을 보여라. 또 $A$와 이 관계에 있는 논리식 전체의 집합은 $A \in \Gamma$이면 $\Gamma$, $A \notin \Gamma$이면 $\mathrm{Frm} - \Gamma$임을 보이고, 두 집합이 모두 공집합이 아님을 보여라.
:::

:::solution
아래에서 [[complete-consistent-set-propositional|완전한 무모순 집합]]의 번호를 쓴다.

1. [[propositional-formula|명제 논리식]]의 (5)의 (ii)에 의해 $(A \leftrightarrow B)$는 $((A \to B) \land (B \to A))$이다. (4)에 의해 이것이 $\Gamma$의 원소인 것은 정확히 $(A \to B) \in \Gamma$이고 $(B \to A) \in \Gamma$일 때이다. (6)에 의해 앞의 것은 "$A \in \Gamma$이면 $B \in \Gamma$"와 같고 뒤의 것은 "$B \in \Gamma$이면 $A \in \Gamma$"와 같다.

2. 1에 의해 이 관계는 "$A$와 $B$가 둘 다 $\Gamma$의 원소이거나 둘 다 원소가 아니다"와 같다. 그래서 [[equivalence-relation|동치관계]]의 반사성, 대칭성, 추이성이 바로 성립한다. 같은 까닭으로 $A \in \Gamma$이면 $A$와 관계되는 논리식은 정확히 $\Gamma$의 원소이고, $A \notin \Gamma$이면 정확히 $\mathrm{Frm} - \Gamma$의 원소이다. (3)에 의해 $\top \in \Gamma$이고 $\bot \in \mathrm{Frm} - \Gamma$이므로 두 집합은 공집합이 아니다.
:::

:::exercise[만족하는 할당이 하나뿐인 집합]
$\Gamma$가 무모순인 집합이라 하자.

1. $\Gamma$를 만족하는 할당이 정확히 하나인 것은, 정확히 모든 논리식 $A$에서 $\Gamma \vdash A$이거나 $\Gamma \vdash \neg A$일 때임을 보여라.
2. $\Gamma = \{\neg p_n : n \in \mathbb{N}\}$이 1의 두 조건을 만족하지만 완전한 집합이 아님을 보여라.
:::

:::solution
1. [[completeness-theorem-propositional|명제 논리의 완전성 정리]]의 (2)에 의해 $\Gamma$는 만족가능하므로 $\Gamma$를 만족하는 할당이 적어도 하나 있다.

   ($\Rightarrow$) $\Gamma$를 만족하는 할당이 $v$ 하나뿐이라 하자. 어떤 $A$에서 $\Gamma \nvdash A$이고 $\Gamma \nvdash \neg A$라면, 완전성 정리의 (6)에 의해 $\Gamma$를 만족하고 $A$를 만족하지 않는 할당과, $\Gamma$를 만족하고 $\neg A$를 만족하지 않는 할당이 있다. 둘 다 $v$이므로 $v \not\models A$이고 $v \not\models \neg A$인데, 이것은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (iii)에 어긋난다.

   ($\Leftarrow$) $v$, $w$가 $\Gamma$를 만족한다고 하자. 자연수 $n$마다 $\Gamma \vdash p_n$이거나 $\Gamma \vdash \neg p_n$이다. [[soundness-of-propositional-natural-deduction|자연연역의 건전성]]의 (2)에 의해 앞의 경우 $v \models p_n$, $w \models p_n$이고, 뒤의 경우 $v \models \neg p_n$, $w \models \neg p_n$이다. 진릿값 할당의 (2)의 (ii), (iii)에 의해 어느 경우든 $v(p_n) = w(p_n)$이다. 정의역 $\mathrm{PVar}$의 모든 원소에서 값이 같으므로 $v = w$이다.

2. 진릿값 할당의 (4)에 의해 모든 명제 변수에서 값이 $F$인 할당 $v_0$이 있고, (2)의 (ii), (iii)에 의해 $v_0 \models \Gamma$이다. $v \models \Gamma$이면 모든 $n$에서 $v \models \neg p_n$이므로 $v(p_n) = F$이고, $v = v_0$이다. 그래서 $\Gamma$는 무모순이고([[satisfiable-implies-consistent-propositional|만족가능하면 무모순]]의 (1)) 만족하는 할당이 하나뿐이며, 1에 의해 모든 $A$에서 $\Gamma \vdash A$이거나 $\Gamma \vdash \neg A$이다.

   그러나 $A = (\neg p_1 \land \neg p_2)$이면 $A$도 $\neg A$도 $\Gamma$의 원소가 아니다. $\Gamma$의 원소 $\neg p_n$은 첫째 기호가 $\neg$이고 길이가 $2$인데([[propositional-formula|명제 논리식]]의 (3)), $A$의 첫째 기호는 $\land$이고 $\neg A$의 길이는 $1 + (1 + 2 + 2) = 6$이다. [[string-of-symbols|기호열]]의 (1)에 의해 이 둘은 $\Gamma$의 어느 원소와도 다르다. 따라서 $\Gamma$는 [[complete-consistent-set-propositional|완전한 무모순 집합]]의 뜻으로 완전하지 않다. 한편 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (1)에 의해 $\Gamma \vdash \neg p_1$, $\Gamma \vdash \neg p_2$이고 (6)의 (i)에 의해 $\Gamma \vdash A$이므로, 완전한 무모순 집합의 (1) "도출되는 것은 원소이다"도 이 $\Gamma$에서는 성립하지 않는다.
:::

:::exercise[어느 할당이든 만족하는 원소가 있는 집합]
$\Delta \subseteq \mathrm{Frm}$이고, 모든 할당 $v$에 $v \models A$인 $A \in \Delta$가 있다고 하자.

1. $\Delta$의 공집합이 아닌 유한 부분집합 $\Delta_0$으로서 모든 할당 $v$에 $v \models A$인 $A \in \Delta_0$이 있는 것이 있음을 보여라.
2. $\Delta = \{\neg p_1, p_2\} \cup \{(p_n \land \neg p_{n+1}) : n \in \mathbb{N}\}$이 가정을 만족함을 보이고, 1의 $\Delta_0$을 하나 구하라. 그 $\Delta_0$의 원소를 $\lor$로 이은 논리식이 정리임을 보여라.
:::

:::solution
1. $\Gamma = \{\neg A : A \in \Delta\}$라 하자. 할당 $v$가 $\Gamma$를 만족하면 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (iii)에 의해 $\Delta$의 어느 원소도 만족하지 않으므로 가정에 어긋난다. 그래서 $\Gamma$는 만족 불가능하고, [[compactness-theorem-propositional|명제 논리의 콤팩트성 정리]]의 (2)에 의해 만족 불가능한 유한 부분집합 $\Gamma_0 \subseteq \Gamma$가 있다. [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 (4)의 (ii)에 의해 $\Gamma_0 \ne \emptyset$이다.

   $\Delta_0 = \{A \in \Delta : \neg A \in \Gamma_0\}$로 둔다. [[unique-readability-of-propositional-formulas|명제 논리식의 유일한 읽기]]의 (5)에 의해 $\neg A = \neg A'$이면 $A = A'$이므로 $A$를 $\neg A$로 보내는 $\Delta_0$에서 $\Gamma_0$으로의 함수는 단사이고, $\Gamma_0$의 원소는 모두 어떤 $A \in \Delta$의 $\neg A$이므로 전사이기도 하다. [[finite-set]]의 (F3), (F4)에 의해 $\Delta_0$은 $\Gamma_0$과 원소의 개수가 같은 유한집합이고, 공집합이 아니다. 할당 $v$가 $\Delta_0$의 어느 원소도 만족하지 않으면 진릿값 할당의 (2)의 (iii)에 의해 $v \models \Gamma_0$이 되어 $\Gamma_0$이 만족 불가능하다는 데 어긋난다.

   $\Delta_0$을 정할 때 원소를 고르는 일은 없다. 조건으로 정한 부분집합이다.

2. 할당 $v$가 $\neg p_1$과 $p_2$를 만족하지 않으면 진릿값 할당의 (2)의 (ii), (iii)에 의해 $v(p_1) = T$, $v(p_2) = F$이고, (2)의 (iv)에 의해 $v \models (p_1 \land \neg p_2)$이다. 그래서 $\Delta$는 가정을 만족하고, 같은 논법으로 $\Delta_0 = \{\neg p_1, (p_1 \land \neg p_2), p_2\}$가 1의 성질을 갖는다.

   $D = (\neg p_1 \lor ((p_1 \land \neg p_2) \lor p_2))$라 하자. 위의 논법과 진릿값 할당의 (2)의 (v)에 의해 모든 할당이 $D$를 만족하므로 $D$는 항진식이고, [[completeness-theorem-propositional|명제 논리의 완전성 정리]]의 (5)에 의해 $\vdash D$이다.
:::
