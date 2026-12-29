---
title: 만족시키는 할당 찾기
title_en: Finding Satisfying Assignments
aliases: [탐색과 판정, 자기 환원, SAT 의 자기 환원, 증명서 찾기, search versus decision, self-reducibility of SAT, search to decision reduction]
kind: theorem
field: computer-science
msc: ["68Q17", "68Q15"]
level: undergrad
summary: 만족가능한지를 답하는 방법에서 만족하는 할당을 찾는 방법을 얻는다. 변수의 값을 앞에서부터 하나씩 고정하며 묻고, 끝에 찾은 할당을 확인한다. 답이 틀릴 수 있는 판정 함수를 써도 확인을 통과한 할당은 믿을 수 있다. P 와 NP 가 같다면 NP 의 어떤 검증기에서든 증명서를 다항 시간에 찾을 수 있다는 것도 증명한다.
requires: [cnf-formula, class-np, polynomial-time-function, closure-of-polynomial-time-functions, bounded-recursion-on-notation, basic-polynomial-time-functions, polynomial-time-list-operations, turing-machine, time-and-space-of-a-turing-machine, formal-language, string-of-symbols, truth-assignment, polynomial-time-binary-arithmetic, mathematical-induction]
proof: full
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/NP/SelfReduction.lean:76 (selfReduceStep), 82 (selfReduce), 86 (search), 91 (queryBound), 242 (verifier_search), 263 (verifier_search_iff), 274 (computableInPolyTime_search), 310 (exists_search)"
    checked: original
    note: "판정 함수를 입력에 달린 아무 함수로 두고, 물음의 길이까지만 옳다고 가정하는 꼴이 (2)와 같다. 출처는 리터럴이 나온 자리마다 묻고 참을 먼저 묻는다. 이 항목은 번호 1 부터 가장 큰 번호까지 묻고 거짓을 먼저 묻는다. 물음의 길이의 상한은 부호가 달라 식이 다르다."
  - ref: barak-introduction-tcs
    loc: "lec_14_PvsNP.md:78–147 (정리 search-dec-thm 과 증명, 알고리즘 searchtodecisionalg)"
    checked: original
    note: "(4)의 (i)이다. 출처는 증명서의 길이를 정확한 다항식으로 두고, 걸음마다 앞부분을 0 으로 늘일 수 있는지와 1 로 늘일 수 있는지를 모두 묻고 0 쪽을 먼저 고른다. 이 항목은 증명서의 길이를 상한으로만 두었으므로, 걸음마다 지금의 단어가 이미 증명서인지 먼저 본다. 출처는 증명에 앞서 3SAT 에서 첫 비트를 하나씩 물어 정하는 생각을 설명하는데, 이것은 (3)과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
리터럴, 절, CNF $C$, 만족, $m(C)$, 부호 $\langle C \rangle \in U^*$, 할당 $v_g$, $\mathrm{SAT}$는 [[cnf-formula|논리곱 표준형과 그 부호]]의 것이다. $\mathsf{FP}$, $\mathsf{P}$, 다항 시간 관계는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$와 증명서는 [[class-np|증명서와 NP]]의 것이다. 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 글자 $1$과 $\mathtt{;}$는 [[turing-machine|튜링 기계]], 단어는 [[formal-language|언어와 언어의 연산]], 앞부분은 [[string-of-symbols|기호열]], 할당은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이다. 할당의 값은 $1$과 $0$으로 적는다. $0^0 = 1$이다.

**앞의 변수 고정하기.** $C$가 CNF이고 $w \in \{0, 1\}^*$라 하자. $C$의 뒤에 $i = 1, \dots, |w|$의 차례로 리터럴이 하나인 절을 붙인 CNF를 $C[w]$로 쓴다. $i$번째로 붙이는 절의 리터럴은 $w(i) = 1$이면 $(\mathtt{+}, i)$, $w(i) = 0$이면 $(\mathtt{-}, i)$이다. $C[\varepsilon] = C$이다.

**판정 함수로 할당 만들기.** $E$가 입력 알파벳이고 $D \subseteq E^* \times U^*$가 $\mathsf{P}$에 속하는 관계라 하자. $D$가 $\mathrm{SAT}$와 관계가 있다고 가정하지 않는다. $e \in E^*$와 CNF $C$에 대하여 단어 $w_0, \dots, w_{m(C)}$를
$$
\begin{aligned}
w_0 &= \varepsilon, \\
q_i &= \langle C[w_i 0] \rangle, \\
w_{i+1} &= \begin{cases} w_i 0 & (D(e, q_i)\text{일 때}) \\ w_i 1 & (\text{아닐 때}) \end{cases}
\end{aligned}
$$
로 정한다($0 \le i < m(C)$). $q_i$들을 $(e, C)$의 **물음**이라 한다. $z = \langle C \rangle$이면 $\operatorname{find}_D(e, z) = w_{m(C)}$이고, $z \in U^*$가 CNF의 부호가 아니면 $\operatorname{find}_D(e, z) = \varepsilon$이다. $(e, z)$가 **확인을 통과한다**는 것은, $z$가 어떤 CNF $C$의 부호이고 $g = \operatorname{find}_D(e, z)$에 대하여 $v_g$가 $C$를 만족한다는 것이다.

다음이 성립한다. $C$는 CNF이고 $n = |\langle C \rangle|$, $w, g \in \{0, 1\}^*$, $v$는 할당이다.

1. (고정하기)
   - (i) $z = \langle C \rangle$이면 $\langle C[w] \rangle$이고 $z \in U^*$가 CNF의 부호가 아니면 $\mathtt{;}$인, $(z, w)$의 함수는 $\mathsf{FP}$의 원소이다.
   - (ii) $|\langle C[w] \rangle| = n + (4 + 5 + \cdots + (|w| + 3))$이다. $w = \varepsilon$이면 괄호 안의 합은 $0$이다.
   - (iii) $v$가 $C[w]$를 만족하는 것은 정확히, $v$가 $C$를 만족하고 $1 \le i \le |w|$인 모든 $i$에서 $v(p_i) = w(i)$일 때이다.
   - (iv) $C[w]$가 만족가능한 것은 정확히 $C[w0]$과 $C[w1]$ 가운데 만족가능한 것이 있을 때이다. $w = \varepsilon$이면 $C$에 대한 말이다.
   - (v) $|w| \ge m(C)$이면, $C[w]$가 만족가능한 것은 정확히 $v_w$가 $C$를 만족할 때이다.
2. (아무 판정 함수로 찾기) $D$와 $e$가 위와 같다고 하자.
   - (i) $\operatorname{find}_D : E^* \times U^* \to \{0, 1\}^*$는 $\mathsf{FP}$의 원소이고, "$(e, z)$가 확인을 통과한다"는 $\mathsf{P}$에 속한다. $|\operatorname{find}_D(e, \langle C \rangle)| = m(C) \le n$이다.
   - (ii) $(e, C)$의 물음은 $m(C)$개이고, 물음의 길이는 모두 $n^2$ 이하이다.
   - (iii) $(e, \langle C \rangle)$가 확인을 통과하면 $C$는 만족가능하다. $D$는 무엇이어도 된다.
   - (iv) $C$가 만족가능하고, $(e, C)$의 모든 물음 $q$에서 "$D(e, q)$인 것은 정확히 $q \in \mathrm{SAT}$일 때이다"가 성립하면, $(e, \langle C \rangle)$는 확인을 통과한다. 이때 $g = \operatorname{find}_D(e, \langle C \rangle)$는, 길이가 $m(C)$이고 $v_{g'}$이 $C$를 만족하는 단어 $g'$ 가운데 앞 글자부터 견주어 가장 작은 것이다.
   - (v) 길이가 $n^2$ 이하인 모든 $q \in U^*$에서 "$D(e, q)$인 것은 정확히 $q \in \mathrm{SAT}$일 때이다"가 성립하면, $C$가 만족가능한 것은 정확히 $(e, \langle C \rangle)$가 확인을 통과할 때이다.
3. ($\mathrm{SAT}$) $\mathrm{SAT} \in \mathsf{P}$인 것은 정확히, 만족가능한 모든 CNF $C$에서 $v_{f(\langle C \rangle)}$가 $C$를 만족하는 함수 $f : U^* \to \{0, 1\}^*$가 $\mathsf{FP}$에 있을 때이다.
4. (모든 증명서) $A$가 입력 알파벳, $R \subseteq A^* \times \{0, 1\}^*$이 $\mathsf{P}$에 속하는 관계, $C_0$, $d$가 수이고 $p(n) = C_0 n^d + C_0$이라 하자. 이 항에서 $|y| \le p(|x|)$이고 $R(x, y)$인 $y \in \{0, 1\}^*$를 $x$의 증명서라 한다.
   - (i) $\mathsf{P} = \mathsf{NP}$이면, $x$의 증명서가 있을 때 $f(x)$가 $x$의 증명서 가운데 하나이고 없을 때 $f(x) = \varepsilon$인 함수 $f : A^* \to \{0, 1\}^*$가 $\mathsf{FP}$에 있다.
   - (ii) 거꾸로, 모든 $A$, $R$, $C_0$, $d$에 대하여 (i)과 같은 $f$가 $\mathsf{FP}$에 있으면 $\mathsf{P} = \mathsf{NP}$이다.
:::

:::english
Literals, clauses, CNFs $C$, satisfaction, $m(C)$, codes $\langle C \rangle \in U^*$, the assignments $v_g$ and $\mathrm{SAT}$ are as in "Conjunctive Normal Forms and Their Codes". $\mathsf{FP}$, $\mathsf{P}$ and polynomial-time relations are as in "Polynomial-Time Functions and the Class P", and $\mathsf{NP}$ and certificates are as in "Certificates and the Class NP". Numbers and input alphabets are as in "Time and Space of a Turing Machine", the letters $1$ and $\mathtt{;}$ are those of "Turing Machine", words are as in "Languages and Operations on Languages", prefixes are as in "String of Symbols", and assignments are as in "Truth Assignment and the Truth Value of a Formula". The values of assignments are written $1$ and $0$. $0^0 = 1$.

**Fixing the first variables.** Let $C$ be a CNF and $w \in \{0, 1\}^*$. We write $C[w]$ for the CNF obtained by appending to $C$, for $i = 1, \dots, |w|$ in order, a clause with a single literal. The literal of the $i$-th appended clause is $(\mathtt{+}, i)$ if $w(i) = 1$ and $(\mathtt{-}, i)$ if $w(i) = 0$. $C[\varepsilon] = C$.

**Building an assignment from a decision procedure.** Let $E$ be an input alphabet and let $D \subseteq E^* \times U^*$ be a relation in $\mathsf{P}$. We do not assume that $D$ is related to $\mathrm{SAT}$. For $e \in E^*$ and a CNF $C$, define words $w_0, \dots, w_{m(C)}$ by
$$
\begin{aligned}
w_0 &= \varepsilon, \\
q_i &= \langle C[w_i 0] \rangle, \\
w_{i+1} &= \begin{cases} w_i 0 & (\text{if } D(e, q_i)) \\ w_i 1 & (\text{otherwise}) \end{cases}
\end{aligned}
$$
for $0 \le i < m(C)$. The $q_i$ are called the **queries** of $(e, C)$. Let $\operatorname{find}_D(e, z) = w_{m(C)}$ if $z = \langle C \rangle$, and $\operatorname{find}_D(e, z) = \varepsilon$ if $z \in U^*$ is not the code of a CNF. We say that $(e, z)$ **passes the check** if $z$ is the code of some CNF $C$ and $v_g$ satisfies $C$ for $g = \operatorname{find}_D(e, z)$.

The following hold. Here $C$ is a CNF, $n = |\langle C \rangle|$, $w, g \in \{0, 1\}^*$, and $v$ is an assignment.

1. (Fixing)
   - (i) The function of $(z, w)$ with value $\langle C[w] \rangle$ if $z = \langle C \rangle$, and $\mathtt{;}$ if $z \in U^*$ is not the code of a CNF, is an element of $\mathsf{FP}$.
   - (ii) $|\langle C[w] \rangle| = n + (4 + 5 + \cdots + (|w| + 3))$. If $w = \varepsilon$, the sum in parentheses is $0$.
   - (iii) $v$ satisfies $C[w]$ if and only if $v$ satisfies $C$ and $v(p_i) = w(i)$ for every $i$ with $1 \le i \le |w|$.
   - (iv) $C[w]$ is satisfiable if and only if at least one of $C[w0]$ and $C[w1]$ is satisfiable. For $w = \varepsilon$ this is a statement about $C$.
   - (v) If $|w| \ge m(C)$, then $C[w]$ is satisfiable if and only if $v_w$ satisfies $C$.
2. (Finding with an arbitrary decision procedure) Let $D$ and $e$ be as above.
   - (i) $\operatorname{find}_D : E^* \times U^* \to \{0, 1\}^*$ is an element of $\mathsf{FP}$, and "$(e, z)$ passes the check" belongs to $\mathsf{P}$. $|\operatorname{find}_D(e, \langle C \rangle)| = m(C) \le n$.
   - (ii) $(e, C)$ has $m(C)$ queries, and every query has length at most $n^2$.
   - (iii) If $(e, \langle C \rangle)$ passes the check, then $C$ is satisfiable. Here $D$ may be anything.
   - (iv) If $C$ is satisfiable, and for every query $q$ of $(e, C)$ we have $D(e, q)$ if and only if $q \in \mathrm{SAT}$, then $(e, \langle C \rangle)$ passes the check. In this case $g = \operatorname{find}_D(e, \langle C \rangle)$ is the smallest, comparing from the first letter, among the words $g'$ of length $m(C)$ such that $v_{g'}$ satisfies $C$.
   - (v) If for every $q \in U^*$ of length at most $n^2$ we have $D(e, q)$ if and only if $q \in \mathrm{SAT}$, then $C$ is satisfiable if and only if $(e, \langle C \rangle)$ passes the check.
3. ($\mathrm{SAT}$) $\mathrm{SAT} \in \mathsf{P}$ if and only if $\mathsf{FP}$ contains a function $f : U^* \to \{0, 1\}^*$ such that $v_{f(\langle C \rangle)}$ satisfies $C$ for every satisfiable CNF $C$.
4. (All certificates) Let $A$ be an input alphabet, $R \subseteq A^* \times \{0, 1\}^*$ a relation in $\mathsf{P}$, $C_0$, $d$ numbers and $p(n) = C_0 n^d + C_0$. In this item a certificate of $x$ is a word $y \in \{0, 1\}^*$ with $|y| \le p(|x|)$ and $R(x, y)$.
   - (i) If $\mathsf{P} = \mathsf{NP}$, then $\mathsf{FP}$ contains a function $f : A^* \to \{0, 1\}^*$ such that $f(x)$ is one of the certificates of $x$ if $x$ has a certificate, and $f(x) = \varepsilon$ if it has none.
   - (ii) Conversely, if for all $A$, $R$, $C_0$, $d$ there is a function $f$ as in (i) in $\mathsf{FP}$, then $\mathsf{P} = \mathsf{NP}$.
:::

## 직관

갈림길이 이어진 미로에서 출구를 찾는다고 합시다. 옆에 있는 안내원은 길을 알려 주지는 않고, "지금 이쪽으로 가면 출구로 갈 수 있나요?"라는 물음에 예, 아니요로만 답합니다. 그래도 충분합니다. 갈림길마다 왼쪽으로 가도 되는지 묻고, 된다면 왼쪽, 안 된다면 오른쪽으로 갑니다. 갈림길이 백 개면 물음도 백 번입니다. 모든 길을 가 보는 것과는 비교할 수 없이 적습니다.

$\mathrm{SAT}$에서는 변수가 갈림길입니다. "만족하는 할당이 있는가"만 답하는 방법이 있을 때, $p_1$을 $0$으로 고정한 식이 만족가능한지 묻습니다. 여기에서 중요한 것은 고정한 식도 다시 논리곱 표준형이라는 점입니다. 리터럴이 하나인 절 $(\mathtt{-}, 1)$을 뒤에 붙이면 그만이므로, 같은 안내원에게 물을 수 있습니다. 이렇게 한 문제의 답을 같은 문제의 더 정해진 경우의 답에서 얻는 것을 자기 환원이라 부릅니다.

안내원이 거짓말을 할지도 모른다면 어떻게 할까요? 끝까지 간 뒤 그곳이 정말 출구인지 보면 됩니다. 확인은 안내원 없이 할 수 있습니다. 출구라면 안내원이 어떤 사람이든 길을 찾은 것이고, 출구가 아니라면 길이 없었거나 안내원이 틀린 것입니다. (2)가 이 이야기입니다. "만족가능하다"는 답은 할당이라는 증거와 함께 오므로 믿을 수 있습니다. "아니다"라는 답은 판정 함수가 물음에 옳게 답했을 때만 믿을 수 있습니다. 그래서 (iv)는 물음에 대해서만, (v)는 길이가 $n^2$ 이하인 단어에 대해서만 옳다고 가정합니다.

(4)는 같은 생각을 아무 검증기에나 씁니다. 다만 물음을 새로 만들어야 합니다. "증명서가 있는가"가 아니라 "이 단어로 시작하는 증명서가 있는가"를 묻습니다. 이 물음도 $\mathsf{NP}$에 속하므로 $\mathsf{P} = \mathsf{NP}$이면 다항 시간에 답할 수 있습니다.

## 증명

:::idea
변수 하나를 $0$과 $1$로 고정한 두 식 가운데 적어도 하나는 만족가능하다. $0$으로 고정한 것을 물어 그렇다면 그쪽으로, 아니면 $1$ 쪽으로 가면 만족가능하다는 성질이 끝까지 지켜진다. 변수를 모두 고정하면 할당은 하나뿐이다. 일반의 검증기에서는 "주어진 단어를 앞부분으로 갖는 증명서가 있다"는 언어를 써서 한 글자씩 늘인다.
:::

:::hint[1. 고정한 식을 만족하는 할당]
$C[w]$를 만족하는 할당은 $C$를 만족하는 할당 가운데 어떤 것인가? 그런 할당에서 $p_{|w| + 1}$의 값은 무엇이 될 수 있는가?
:::

:::hint[2. 지켜지는 성질]
물음의 답이 모두 옳다고 하자. $C[w_i]$가 만족가능하면 $C[w_{i+1}]$도 만족가능한가? $i = m(C)$에서 이것은 무슨 말이 되는가?
:::

:::hint[3. 아무 검증기에서]
$x$와 $w$를 단어 하나로 묶고, $w$로 시작하는 $x$의 증명서가 있는 것을 모은 언어를 생각하자. 이 언어의 증명서로 무엇을 쓰면 되는가?
:::

:::proof
[[cnf-formula|논리곱 표준형과 그 부호]]의 번호는 "CF", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 번호는 "BR", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[class-np|증명서와 NP]]의 번호는 "NP"를 붙여 인용한다. 상수, 합성, 경우 나누기, 논리 연산, 이어 붙이기는 PF (6)의 (i)–(iii)과 CL (1)–(4)에 의하며 다시 적지 않는다.

**(1)** (i) $i < |w|$일 때 $w(i + 1) = 1$이면 $\mathtt{+}1^{i+1}\mathtt{,}\mathtt{;}$이고 아니면 $\mathtt{-}1^{i+1}\mathtt{,}\mathtt{;}$인 $(1^i, w)$의 함수는 BF (3)의 (ii)에 의해 $\mathsf{FP}$의 원소이다. LO (2)의 (i)로 이것을 차례로 이으면 붙이는 절들로 된 CNF의 부호이고, CF (1)의 (i)에 의해 $\langle C \rangle$ 뒤에 이으면 $\langle C[w] \rangle$이다. $z$가 부호인지는 CF (1)의 (iii)으로 가린다.

(ii) $i$번째로 붙이는 절의 부호와 끝의 $\mathtt{;}$는 합하여 길이가 $i + 3$이다.

(iii) 리터럴이 하나인 절을 만족하는 것은 그 리터럴을 만족하는 것이다. CF (3)의 (iii)을 쓴다.

(iv) $v$가 $C[w]$를 만족하면, (iii)에 의해 $v(p_{|w|+1}) = 0$일 때는 $C[w0]$을, $1$일 때는 $C[w1]$을 만족한다. 거꾸로 $C[w0]$이나 $C[w1]$을 만족하는 할당은 $C[w]$를 만족한다.

(v) $1 \le i \le |w|$에서 $v_w(p_i) = w(i)$이므로, $v_w$가 $C$를 만족하면 (iii)에 의해 $C[w]$를 만족한다. 거꾸로 $v$가 $C[w]$를 만족하면 $C$에 나오는 번호 $i \le m(C) \le |w|$에서 $v(p_i) = w(i) = v_w(p_i)$이다. $v$가 $C$를 만족하므로 CF (3)의 (i)에 의해 $v_w$도 $C$를 만족한다.

**(2)** (i) (1)의 (i)의 함수를 $F(z, w)$라 하자. $D(e, F(z, w0))$이면 $w0$이고 아니면 $w1$인 함수 $s(e, z, w)$는 $\mathsf{FP}$의 원소이고, 값의 길이는 $|w| + 1$이다. BR (4)의 (iii)과 BR (3)에 의해 $(1^j, e, z)$에서 $\varepsilon$에 $s(e, z, \cdot)$를 $j$번 되풀이한 값을 주는 함수가 $\mathsf{FP}$의 원소이다. $j$에 대한 [[mathematical-induction|귀납법]]으로, $z = \langle C \rangle$이고 $j \le m(C)$이면 이 값은 $w_j$이다. $1^{m(C)}$는 CF (2)의 (i)로 얻으므로 $\operatorname{find}_D \in \mathsf{FP}$이다. 확인을 통과한다는 관계는 CF (4)의 (ii)의 관계에 $(z, \operatorname{find}_D(e, z))$를 넣은 것이다. 길이는 $w_{i+1}$이 $w_i$보다 한 글자 길다는 것과 CF (1)의 (ii)에서 나온다.

(ii) $m = m(C)$라 하자. $m = 0$이면 물음이 없다. $m \ge 1$이면 번호가 $m$인 리터럴이 $C$에 있으므로 CF (1)의 (ii)에 의해 $n \ge (m + 2) + 1 = m + 3$이다. $q_i$는 $C$ 뒤에 절 $i + 1 \le m$개를 붙인 것의 부호이고, 붙인 절마다 길이가 $m + 3 \le n$ 이하로 는다. 따라서 $|q_i| \le n + mn \le n + (n - 3)n \le n^2$이다.

(iii) 확인을 통과하면 $v_g$가 $C$를 만족한다.

(iv) $0 \le i \le m(C)$인 모든 $i$에서 $C[w_i]$가 만족가능하다는 것을 $i$에 대한 귀납법으로 보인다. $C[w_0] = C$는 만족가능하다. $C[w_i]$가 만족가능하고 $i < m(C)$라 하자. $D(e, q_i)$이면 가정에 의해 $q_i \in \mathrm{SAT}$이고 $C[w_i 0]$이 만족가능하다. 아니면 $C[w_i 0]$은 만족가능하지 않으므로 (1)의 (iv)에 의해 $C[w_i 1]$이 만족가능하다. 두 경우 모두 $C[w_{i+1}]$이 만족가능하다. $i = m(C)$에서 (1)의 (v)를 쓰면 $v_g$가 $C$를 만족한다.

$g'$의 길이가 $m(C)$이고 $v_{g'}$이 $C$를 만족하며 $g' \ne g$라 하자. 두 단어의 글자가 처음으로 다른 자리를 $i + 1$이라 하면 $g'$의 처음 $i$글자는 $w_i$이다. $g(i + 1) = 1$이고 $g'(i + 1) = 0$이라 하자. $w_{i+1} = w_i 1$이므로 $q_i \notin \mathrm{SAT}$이다. 그런데 $w_i 0$은 $g'$의 앞부분이므로 (1)의 (iii)에 의해 $v_{g'}$이 $C[w_i 0]$을 만족하여 모순이다. 그러므로 $g(i + 1) = 0$, $g'(i + 1) = 1$이고 $g$가 더 작다.

(v) (ii)에 의해 모든 물음의 길이가 $n^2$ 이하이므로 (iii)과 (iv)에서 나온다.

**(3)** $\mathrm{SAT} \in \mathsf{P}$이면 $D(e, z)$를 "$z \in \mathrm{SAT}$"로 두고 $f(z) = \operatorname{find}_D(\varepsilon, z)$로 둔다. 모든 물음에서 $D$가 옳으므로 (2)의 (iv)에 의해 $f$가 구하는 함수이다. 거꾸로 이런 $f$가 있으면, $z \in \mathrm{SAT}$인 것은 정확히 $z$가 어떤 CNF의 부호이고 $v_{f(z)}$가 그 CNF를 만족할 때이다. 이것은 CF (4)의 (ii)에 의해 다항 시간 관계이다.

**(4)** (i) $A \cup \{0, 1\}$의 원소가 아닌 글자 $c$를 $B = A \cup \{0, 1, c\}$가 입력 알파벳이 되도록 잡는다. $x \in A^*$, $w \in \{0, 1\}^*$를 묶은 단어 $xcw$ 가운데, $w$를 앞부분으로 갖는 $x$의 증명서가 있는 것 전체의 언어를 $K \subseteq B^*$라 하자. $K \in \mathsf{NP}$임을 보인다. 관계 $R'(u, y)$를 "$u$는 $xcw$ 꼴의 묶은 단어이고 $|wy| \le p(|x|)$이며 $R(x, wy)$이다"로 두면, CL (8)의 (i), BF (2)의 (iv), BF (4)의 (i)에 의해 $R' \in \mathsf{P}$이다. $R'(u, y)$이면 $|y| \le p(|x|) \le p(|u|)$이다. $K = \{u : R'(u, y)\text{인 } y\text{가 있다}\}$이므로 NP (2)의 (iii)에 의해 $K \in \mathsf{NP}$이다.

$\mathsf{P} = \mathsf{NP}$라 하자. $K \in \mathsf{P}$이므로 "$xcw \in K$"는 $(x, w)$에 대한 다항 시간 관계이다. 함수 $s(x, w)$를 다음 가운데 처음으로 맞는 것으로 정한다.
- $w$가 $x$의 증명서이면 $w$.
- $xcw0 \in K$이면 $w0$.
- $xcw1 \in K$이면 $w1$.
- 그 밖에는 $w$.

$s \in \mathsf{FP}$이고 $|s(x, w)| \le |w| + 1$이다. BR (4)의 (iii), BR (3)과 BF (2)의 (iv)에 의해, $\varepsilon$에서 시작해 $s(x, \cdot)$를 $p(|x|)$번 되풀이한 값 $u(x)$는 $\mathsf{FP}$의 원소인 함수이다. $u(x)$가 $x$의 증명서이면 $f(x) = u(x)$, 아니면 $f(x) = \varepsilon$으로 두면 $f \in \mathsf{FP}$이다.

$x$의 증명서가 없으면 $f(x) = \varepsilon$이다. $x$의 증명서가 있다고 하고, $j$번 되풀이한 값을 $u_j$라 하자. $xcu_0 = xc \in K$이다. $xcu_j \in K$이고 $u_j$가 증명서가 아니면, $u_j$를 앞부분으로 갖는 증명서는 $u_j$보다 길어서 $u_j 0$이나 $u_j 1$로 시작한다. 따라서 $u_{j+1}$은 $u_j$보다 한 글자 길고 $xcu_{j+1} \in K$이다. $u_j$가 증명서이면 그 뒤의 값은 모두 $u_j$이다. 그러므로 모든 $j$에서 $xcu_j \in K$이고, $u_j$가 증명서가 아니면 $|u_j| = j$이다. $u_{p(|x|)}$가 증명서가 아니라면 길이가 $p(|x|)$이고, 이것을 앞부분으로 갖는 증명서는 길이가 $p(|x|)$ 이하이므로 자기 자신이다. 이것은 모순이므로 $u(x) = u_{p(|x|)}$는 증명서이다.

(ii) $L \in \mathsf{NP}$이고 $(R, C_0, d)$가 $A$ 위의 언어 $L$의 검증기라 하자. 가정의 $f$에 대하여 $x \in L$인 것은 정확히 $|f(x)| \le p(|x|)$이고 $R(x, f(x))$일 때이므로 $L \in \mathsf{P}$이다. NP (4)와 함께 $\mathsf{P} = \mathsf{NP}$이다.
:::

## 예시와 반례

:::example[물음 세 번으로 할당 찾기]
$C$의 절이 다음 셋이라 합시다.
$$
\begin{aligned}
&(\mathtt{-}, 1), (\mathtt{-}, 2) \\
&(\mathtt{+}, 2), (\mathtt{+}, 3) \\
&(\mathtt{-}, 1), (\mathtt{-}, 3)
\end{aligned}
$$
$m(C) = 3$이고, 부호의 길이는 $8 + 10 + 9 = 27$입니다. $D$가 모든 물음에 옳게 답한다고 합시다.

| $i$ | 물음 $q_i$ | $q_i$의 길이 | $q_i \in \mathrm{SAT}$ | $w_{i+1}$ |
|---|---|---|---|---|
| $0$ | $\langle C[0] \rangle$ | $31$ | 예 | $0$ |
| $1$ | $\langle C[00] \rangle$ | $36$ | 예 | $00$ |
| $2$ | $\langle C[000] \rangle$ | $42$ | 아니요 | $001$ |

$000$은 둘째 절을 만족하지 않으므로 마지막 답이 "아니요"입니다. 찾은 할당은 $p_3$만 참인 것이고 세 절을 모두 만족합니다. $C$를 만족하는 길이 $3$인 단어는 $001$, $010$, $011$이고, 그 가운데 가장 작은 것을 찾았습니다. (2)의 (ii)의 상한은 $27^2 = 729$로 넉넉합니다.
:::

:::example[앞부분을 늘여 약수 찾기]
$x$가 $n \ge 0$의 이진 표기이고 $y$가 $1 < a < n$인 $n$의 약수 $a$의 이진 표기라는 관계를 $R(x, y)$라 합시다. [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 (1)과 (2)에 의해 $R \in \mathsf{P}$입니다. $p(k) = k + 1$로 둡니다. $n = 6$이면 $x = 110$이고 증명서는 $2$와 $3$의 이진 표기 $10$과 $11$입니다. (4)의 되풀이는 $\varepsilon$에서 시작합니다. $0$으로 시작하는 증명서는 없고 $1$로 시작하는 것은 있으므로 $1$이 됩니다. $1$은 증명서가 아니고 $10$으로 시작하는 증명서가 있으므로 $10$이 됩니다. $10$은 증명서이므로 남은 두 번은 그대로입니다. $\mathsf{P} = \mathsf{NP}$이면 이렇게 합성수의 약수를 다항 시간에 찾을 수 있습니다.
:::

:::counterexample[확인을 빼면 안 된다]
앞의 $C$에서 $D$가 모든 물음에 "예"라고 답한다고 합시다. 그러면 $\operatorname{find}_D(e, \langle C \rangle) = 000$이고 이 할당은 둘째 절을 만족하지 않습니다. $C$는 만족가능한데도 확인을 통과하지 못했습니다. 확인을 통과하지 못했다는 것만으로는 $C$가 만족 불가능하다고 말할 수 없고, 확인 없이 $000$을 답으로 내면 틀립니다.
:::

:::counterexample[통과했다고 판정 함수가 옳은 것은 아니다]
앞의 $C$에서 $D$가 둘째 물음 $\langle C[00] \rangle$에만 "아니요"라고 틀리게 답하고 다른 단어에는 모두 옳게 답한다고 합시다. $w_2 = 01$이고, $C[010]$은 만족가능하므로 $\operatorname{find}_D(e, \langle C \rangle) = 010$입니다. 이 할당은 $C$를 만족하므로 확인을 통과합니다. 다만 가장 작은 단어 $001$은 아닙니다.
:::

:::counterexample[증명서가 있는지만 물어서는 늘일 수 없다]
(4)의 증명에서 묻는 것은 "$x$의 증명서가 있는가"가 아니라 "$w$로 시작하는 $x$의 증명서가 있는가"입니다. 약수의 예에서 $6$이 합성수라는 답은 약수가 있다는 것만 말하고, 첫 글자를 무엇으로 할지 알려 주지 않습니다. $\mathrm{SAT}$에서는 이 두 가지 물음이 같은 언어에 대한 것입니다. 앞부분을 고정한 식도 CNF이기 때문입니다.
:::

## 확인 질문

:::check[나오지 않는 변수도 물을까요?]
묻습니다. 절이 $(\mathtt{+}, 100)$ 하나인 $C$는 $m(C) = 100$이므로 물음이 $100$개입니다. $D$가 옳으면 나오지 않는 변수의 값은 $0$이 됩니다. $0$으로 고정해도 만족가능한지가 바뀌지 않기 때문입니다. 번호 $i$를 $1^i$로 적으므로 물음의 개수는 부호의 길이 이하입니다. 번호를 이진 표기로 적는 부호였다면 번호가 부호의 길이보다 훨씬 클 수 있어서, 나오는 변수만 골라 물어야 합니다.
:::

:::check[만족 불가능한 C 에서 find 의 값은 무엇일까요?]
$D$가 무엇이든 길이 $m(C)$인 단어 하나가 나오고, 확인을 통과하지 못합니다. $D$가 모든 물음에 옳으면 답이 모두 "아니요"이므로 $1 \cdots 1$이 나옵니다.
:::

:::check[빈 CNF 와 빈 절 하나로 된 CNF 에서는 어떻게 될까요?]
둘 다 $m(C) = 0$이므로 물음이 없고 찾은 단어는 $\varepsilon$입니다. $v_\varepsilon$은 모든 변수가 거짓인 할당입니다. 빈 CNF는 확인을 통과하고, 빈 절이 있는 CNF는 통과하지 못합니다. 두 경우 모두 $D$에게 한 번도 묻지 않고 옳은 답을 얻습니다.
:::
