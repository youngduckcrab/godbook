---
title: 정해진 공간 안의 되풀이와 재귀
title_en: Iteration and Recursion in Bounded Space
aliases: [공간으로 실행된다, 공간으로 얻어진다, 공간으로 판정된다, s-공간 걸음, 다항 공간 걸음, 공간 안의 재귀, 이진 계수기, NP 와 PSPACE, reuse of space, space-bounded step, binary counter, recursion of bounded depth]
kind: theorem
field: computer-science
msc: ["68Q15", "68Q04"]
level: undergrad
summary: 입력을 읽기만 하면서 작업 테이프의 단어들을 고치는 일을 부품으로 보고, 부품을 이을 때 드는 칸을 센다. 같은 칸을 다시 쓰므로 아무리 여러 번 되풀이해도 칸은 한 번 할 때의 가장 큰 칸만큼만 든다. 깊이가 유계인 재귀와 모든 단어를 차례로 보는 계수기를 정해진 공간 안에서 할 수 있고, 그래서 NP 와 coNP 는 PSPACE 에 들어 있다.
requires: [turing-machine, time-and-space-of-a-turing-machine, building-turing-machines, space-complexity-classes, polynomial-time-function, basic-polynomial-time-functions, polynomial-time-binary-arithmetic, class-np, formal-language, reversal-and-homomorphisms-of-regular-languages, prime-power-divisors, division-theorem, prime-number, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Machines/Turing/MultiTape/Complexity/InSpace/Plain.lean:128 (comp), 154 (ite), 194 (정해진 횟수의 되풀이); Complexity/Computability/Complexity/Classes/Space/Closure.lean:79 (mem_PSPACE_iff_computableInPolySpace), 97 (compl_mem_PSPACE), 143 (PolyTimeReducible.mem_PSPACE), 158 (setOf_exists_mem_PSPACE); Complexity/Computability/Machines/Turing/MultiTape/Complexity/LogSpace/Savitch.lean:26–36, 621 (더미로 하는 재귀)"
    checked: original
    note: "출처도 공간 안에서 계산되는 함수의 합성, 갈래, 되풀이를 따로 정리하고, 재귀를 줄의 더미와 한 단계의 함수로 바꾸어 돌린다. 진술의 꼴, 곧 입력 테이프를 따로 두고 단어 여러 개를 고치는 프로그램의 칸을 C S + C 로 재는 것과 (6)의 두 수 δ, μ 로 재귀의 끝남을 적는 것은 이 항목에서 정했고 증명도 이 강의의 기계로 새로 썼다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:28929–28962 (SAT 를 선형 공간에서 결정하는 풀이 예), 29194–29200 (공간을 다시 쓴다는 주의), 29213–29217, 29248–29251, 29258–29261 (연습문제), 29758–29760 (PSPACE 가 다항 시간 환원에 닫혀 있다는 연습문제)"
    checked: original
    note: "할당을 하나씩만 적고 칸을 다시 쓰는 출처의 풀이 예와 주의는 (7)의 (iii), 예시 '증명서를 모두 확인하는 데 드는 칸'과 같은 발상이다. 만족하는 할당의 개수를 계수기로 세는 연습문제는 (8)의 (ii)와, 환원에 닫혀 있다는 연습문제는 (8)의 (i)과, NP ⊆ PSPACE 의 까닭을 묻는 연습문제는 (8)의 (iii)과 같은 내용이다. 출처는 칸의 상한을 기계의 설명에서 바로 읽는다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:350–377 (NTIME(f) ⊆ DSPACE(f) 와 증명)"
    checked: original
    note: "f(n) ≥ n 일 때 비결정적 선택을 차례로 모두 시험하며 칸을 다시 쓰는 증명이다. (8)의 (iii)의 NP ⊆ PSPACE 는 증명서를 차례로 모두 시험하는 같은 발상에서 나온다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
튜링 기계, 배치, $\operatorname{tape}$, $\operatorname{out}$, 처음 배치 $I_M$, 자료 글자는 [[turing-machine|튜링 기계]]의 것이고, 수, 입력 알파벳, 쓴 칸의 수, 다항식으로 유계, 특성함수는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. 프로그램과 그 멈춤 상태 $h$, 더미 배치 $[\![q, w]\!]$는 [[building-turing-machines|튜링 기계 이어 붙이기]]의 것이고, $\ell(n)$, $\operatorname{DSPACE}(s)$, $\mathsf{PSPACE}$는 [[space-complexity-classes|공간 복잡도 모임]]의 것이다. $\mathsf{FP}$, $\mathsf{P}$, 다항 상한은 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$와 $\mathsf{coNP}$는 [[class-np|증명서와 NP]], $\operatorname{bin}$은 [[polynomial-time-binary-arithmetic|이진 단어의 산술]], $\operatorname{val}$은 그 항목에서 쓴 이진 표기의 값, $\operatorname{rev}$는 [[reversal-and-homomorphisms-of-regular-languages|뒤집기와 준동형]], 단어와 언어는 [[formal-language|언어와 언어의 연산]]의 것이다.

이 항목에서 $A$와 $B$는 입력 알파벳이고 $0, 1 \in B$이다. $m \ge 0$이고, $(B^*)^m$은 $B$ 위의 단어 $m$개의 열 $w = (w_1, \dots, w_m)$ 전체의 집합이며($m = 0$이면 빈 열 하나로 된 집합이다) $|w| = |w_1| + \cdots + |w_m|$이다. $D \subseteq A^* \times (B^*)^m$이고 그 원소를 $(x, w)$로 쓴다. $m = 0$이면 $(x, (\,))$를 $x$와 같이 본다. $S$는 $D$에서 수로 가는 함수, $s$는 수에서 수로 가는 함수이다.

**공간 $S$로 실행된다.** 함수 $g : D \to (B^*)^m$이 $D$ 위에서 **공간 $S$로 실행된다**(runs in space $S$)는 것은, 수 $C$와, 테이프가 $k \ge m + 1$개($k \ge 2$)이고 $A$와 $B$의 원소가 모두 자료 글자인 프로그램 $M$이 있어, 모든 $(x, w) \in D$에 대하여 더미 배치 $[\![q_0, (x, w_1, \dots, w_m, \varepsilon, \dots, \varepsilon)]\!]$에서 시작한 $M$의 계산에서 다음이 성립한다는 것이다.
- (가) $g(x, w) = (w'_1, \dots, w'_m)$이라 할 때 $M$은 $[\![h, (x, w'_1, \dots, w'_m, \varepsilon, \dots, \varepsilon)]\!]$로 멈춘다.
- (나) 모든 시각에 테이프 $1$은 $\operatorname{tape}(x)$이고 그 머리의 자리는 $|x| + 1$ 이하이다.
- (다) 모든 시각에 테이프 $2, \dots, k$에서 쓴 칸의 수를 더한 것이 $C \cdot S(x, w) + C$ 이하이다.

**얻는다, 판정한다.** 함수 $f : D \to B^*$가 **공간 $S$로 얻어진다**는 것은, $(x, w) \in D$일 때 $(x, (w_1, \dots, w_m, \varepsilon))$에서 $(w_1, \dots, w_m, f(x, w))$를 값으로 하는 함수가 공간 $S(x, w)$로 실행된다는 것이다. 관계 $R \subseteq D$가 $D$ 위에서 **공간 $S$로 판정된다**는 것은, $(x, w) \in R$이면 $1$, 아니면 $0$인 함수 $\chi_R : D \to \{0, 1\}^*$이 공간 $S$로 얻어진다는 것이다.

**두 가지 걸음.** 공간 $s(|x|) + |w|$로 실행되거나 얻어지거나 판정되는 것을 **$s$-공간 걸음**으로 한다고 한다. 어떤 다항 상한 $P$에 대하여 공간 $P(|x| + |w|)$로 실행되거나 얻어지거나 판정되는 것을 **다항 공간 걸음**으로 한다고 한다. 두 가지 모두 걸음 수에는 아무 조건도 두지 않는다.

다음이 성립한다.

1. (잇는 규칙) $g$, $f$, $R$은 $D$ 위의 것이다.
   - (i) $D' \subseteq D$이고 수 $K$가 있어 $D'$ 위에서 $S \le K S' + K$이면, $D$ 위에서 공간 $S$로 실행되는 $g$는 $D'$ 위에서 공간 $S'$으로 실행된다. $g$가 공간 $S$로 실행되면 $|w|$와 $|g(x, w)|$는 어떤 $C$에 대하여 $C \cdot S(x, w) + C$ 이하이다. $f$가 공간 $S$로 얻어질 때 $|w|$와 $|f(x, w)|$도 그렇다.
   - (ii) (곁의 단어) $i_1, \dots, i_m$이 $\{1, \dots, m'\}$의 서로 다른 원소이고 $D' \subseteq A^* \times (B^*)^{m'}$이며, $(x, v) \in D'$이면 $(x, (v_{i_1}, \dots, v_{i_m})) \in D$라 하자. $g$가 $D$ 위에서 공간 $S$로 실행되면, $v_{i_1}, \dots, v_{i_m}$을 $g$로 바꾸고 다른 단어를 그대로 두는 함수는 $D'$ 위에서 공간 $S(x, (v_{i_1}, \dots, v_{i_m})) + |v|$로 실행된다. $f$와 $R$에 대해서도 같다.
   - (iii) (이어 하기) $g$가 $D$ 위에서 공간 $S$로, $g' : D' \to (B^*)^m$이 $D'$ 위에서 공간 $S'$으로 실행되고 모든 $(x, w) \in D$에서 $(x, g(x, w)) \in D'$이면, $g'(x, g(x, w))$를 값으로 하는 함수는 $D$ 위에서 공간 $S(x, w) + S'(x, g(x, w))$로 실행된다.
   - (iv) (갈래) $R$이 $D$ 위에서 공간 $S$로 판정되고 $g_1$이 $R$ 위에서, $g_2$가 $D - R$ 위에서 공간 $S$로 실행되면, $R$에서 $g_1$이고 $D - R$에서 $g_2$인 함수는 $D$ 위에서 공간 $S$로 실행된다. 얻는 함수에 대해서도 같다.
   - (v) (대입) $f_1, \dots, f_p$가 $D$ 위에서 공간 $S$로 얻어진다고 하자. $p = m$이면 $(f_1(x, w), \dots, f_m(x, w))$를 값으로 하는 함수는 공간 $S$로 실행된다. $f'$이 $D' \subseteq A^* \times (B^*)^p$ 위에서 공간 $S'$으로 얻어지고 늘 $(x, (f_1(x, w), \dots, f_p(x, w))) \in D'$이면, $f'(x, (f_1(x, w), \dots, f_p(x, w)))$는 $D$ 위에서 공간 $S(x, w) + S'(x, (f_1(x, w), \dots, f_p(x, w)))$로 얻어진다.
   - (vi) (논리) $R$과 $R'$이 $D$ 위에서 공간 $S$로 판정되면 $D - R$, $R \cap R'$, $R \cup R'$도 그렇다.
2. (부품) $1 \le i, j \le m$, $a \in B$, $u \in B^*$, $E \subseteq B$라 하자. 다음은 $A^* \times (B^*)^m$ 위에서 공간 $|w|$로 할 수 있다.
   - (i) $u$, $w_i$, $w_i w_j$, $w_i a$, $\operatorname{rev}(w_i)$, $a^{|w_i|}$, $w_i$의 마지막 글자($w_i = \varepsilon$이면 $\varepsilon$), $w_i$에서 마지막 글자를 지운 단어($w_i = \varepsilon$이면 $\varepsilon$)를 얻는 것.
   - (ii) $w_i = w_j$, $w_i = \varepsilon$, "$w_i$의 마지막 글자가 $a$이다", $w_i \in E^*$를 판정하는 것.

   또 $A \subseteq B$이면 $x$는 공간 $|x| + |w|$로 얻어진다.
3. (기계로 얻기)
   - (i) $M$은 테이프가 $k \ge 2$개인 기계, $k \ge m + 1$이고 $A$와 $B$의 원소가 모두 $M$의 자료 글자라 하자. 모든 $(x, w) \in D$에 대하여, $I_M(x, w_1, \dots, w_m)$에서 시작한 계산이 멈추고, 모든 시각에 테이프 $1$이 $\operatorname{tape}(x)$이고 그 머리의 자리가 $|x| + 1$ 이하이며, 테이프 $2, \dots, k$에서 쓴 칸의 수를 더한 것이 $S(x, w)$ 이하라고 하자. 멈출 때 마지막 테이프에서 읽는 단어가 $f(x, w) \in B^*$이면 $f$는 $D$ 위에서 공간 $S(x, w) + |w|$로 얻어진다. $M$의 멈춤 상태의 집합이 $\{q_+, q_-\}$이고 $(x, w) \in R$이면 $q_+$로, 아니면 $q_-$로 멈추면 $R$은 $D$ 위에서 공간 $S(x, w) + |w|$로 판정된다.
   - (ii) $L \subseteq A^*$일 때 $L \in \operatorname{DSPACE}(s)$인 것은 정확히 $L$이 $A^*$ 위에서($m = 0$) 공간 $s(|x|)$로 판정될 때이다.
   - (iii) $L \in \operatorname{DSPACE}(s)$이고 $L \subseteq B^*$이면, $w_i \in L$은 $A^* \times (B^*)^m$ 위에서 공간 $s(|w_i|) + |w|$로 판정된다.
   - (iv) $f : A^* \times (B^*)^m \to B^*$가 $\mathsf{FP}$의 원소이면 $f$는 다항 공간 걸음으로 얻어진다. $R \subseteq A^* \times (B^*)^m$이 $\mathsf{P}$에 속하면 $R$은 다항 공간 걸음으로 판정된다.
4. (두 가지 걸음)
   - (i) (1)의 (ii)–(vi)에서 주어진 것이 모두 $s$-공간 걸음이면 만들어진 것도 $s$-공간 걸음이고, 모두 다항 공간 걸음이면 다항 공간 걸음이다.
   - (ii) (2)의 (i)과 (ii)는 모든 $s$에 대하여 $s$-공간 걸음이다. 수 $K$가 있어 모든 $n$에서 $s(n) \le K s'(n) + K$이면 $s$-공간 걸음은 $s'$-공간 걸음이고, $s$가 다항식으로 유계이면 $s$-공간 걸음은 다항 공간 걸음이다.
   - (iii) $L \subseteq A^*$일 때 $L \in \operatorname{DSPACE}(s)$인 것은 정확히 $L$이 $A^*$ 위에서 $s$-공간 걸음으로 판정될 때이고, $L \in \mathsf{PSPACE}$인 것은 정확히 $L$이 $A^*$ 위에서 다항 공간 걸음으로 판정될 때이다. $L \subseteq B^*$이고 $L \in \mathsf{PSPACE}$이면 $w_i \in L$은 $A^* \times (B^*)^m$ 위에서 다항 공간 걸음으로 판정된다.
5. (되풀이) $R \subseteq D$가 $D$ 위에서 공간 $S$로 판정되고, $g : D - R \to (B^*)^m$이 공간 $S$로 실행되며, $(x, w) \in D - R$이면 $(x, g(x, w)) \in D$라 하자. $(x, w) \in D$에 대하여 $z_0 = w$, $z_{j+1} = g(x, z_j)$를 $(x, z_j) \notin R$인 동안 이어 간다. $(x, z_p) \in R$인 $p$에 이르는 $(x, w)$ 전체의 집합을 $D_0$이라 하고, $D_0$에서 $z_p$를 $\operatorname{it}(x, w)$로, $S(x, z_0), \dots, S(x, z_p)$ 가운데 가장 큰 것을 $S^{\max}(x, w)$로 쓴다.
   - (i) $\operatorname{it}$은 $D_0$ 위에서 공간 $S^{\max}$로 실행된다. $p$가 아무리 커도 그렇다.
   - (ii) $D_1 \subseteq D_0$이라 하자. $R$과 $g$가 $s$-공간 걸음이고 수 $K$가 있어 모든 $(x, w) \in D_1$과 $0 \le j \le p$에서 $|z_j| \le K(s(|x|) + |w|) + K$이면, $\operatorname{it}$은 $D_1$ 위에서 $s$-공간 걸음으로 실행된다. $R$과 $g$가 다항 공간 걸음이고 다항 상한 $P$가 있어 늘 $|z_j| \le P(|x| + |w|)$이면 $\operatorname{it}$은 $D_1$ 위에서 다항 공간 걸음으로 실행된다.
6. (깊이가 유계인 재귀) $q \ge 1$, $Z \subseteq A^* \times (B^*)^q$라 하고 $Z$의 원소 $(x, z)$에서 $z$를 **줄**(frame)이라 하자. 함수 $\kappa : Z \to \{\varepsilon, 0, 1\}$이 있고, $Z' = \{(x, z) \in Z : \kappa(x, z) = \varepsilon\}$에서 $(B^*)^q$로 가는 함수 $\operatorname{ch}$, $\operatorname{nx}_0$, $\operatorname{nx}_1$이 있어 $(x, z) \in Z'$이면 $(x, \operatorname{ch}(x, z))$, $(x, \operatorname{nx}_0(x, z))$, $(x, \operatorname{nx}_1(x, z))$가 모두 $Z$의 원소라 하자. 또 $Z$에서 수로 가는 함수 $\delta$, $\mu$가 있어 모든 $(x, z) \in Z'$과 $v \in \{0, 1\}$에서
   $$
   \begin{aligned}
   &\delta(x, \operatorname{ch}(x, z)) < \delta(x, z), \\
   &\delta(x, \operatorname{nx}_v(x, z)) \le \delta(x, z), \\
   &\mu(x, \operatorname{nx}_v(x, z)) < \mu(x, z)
   \end{aligned}
   $$
   라 하자.
   - (i) 다음을 만족하는 함수 $\Phi : Z \to \{0, 1\}$이 정확히 하나 있다. $\kappa(x, z) \ne \varepsilon$이면 $\Phi(x, z) = \kappa(x, z)$이고, $\kappa(x, z) = \varepsilon$이면 $v = \Phi(x, \operatorname{ch}(x, z))$라 할 때 $\Phi(x, z) = \Phi(x, \operatorname{nx}_v(x, z))$이다.
   - (ii) $\lambda$, $\sigma$가 $A^*$에서 수로 가는 함수이고 모든 $(x, z) \in Z$에서 $|z| \le \lambda(x)$라 하자. $\kappa$가 $Z$ 위에서 공간 $\sigma(x)$로 얻어지고 $\operatorname{ch}$, $\operatorname{nx}_0$, $\operatorname{nx}_1$이 $Z'$ 위에서 공간 $\sigma(x)$로 실행되면, $\Phi$는 $Z$ 위에서 공간
     $$
     \begin{aligned}
     &(\delta(x, z) + 1)(\lambda(x) + 1) \\
     &\quad + \sigma(x)
     \end{aligned}
     $$
     로 얻어진다.
   - (iii) $\kappa$, $\operatorname{ch}$, $\operatorname{nx}_0$, $\operatorname{nx}_1$이 $s$-공간 걸음이고, 수 $K$와 수에서 수로 가는 함수 $r$가 있어 모든 $(x, z) \in Z$에서 $|z| \le K s(|x|) + K$, $\delta(x, z) \le r(|x|)$라 하자. $s'$이 모든 $n$에서 $s'(n) \ge (r(n) + 1)(s(n) + 1)$인 함수이면 $\Phi$는 $Z$ 위에서 공간 $s'(|x|)$로 얻어진다. 그 넷이 다항 공간 걸음이고 어떤 다항 상한 $P$에 대하여 $Z$ 위에서 늘 $|z| \le P(|x|)$, $\delta(x, z) \le P(|x|)$이면, $\Phi$는 $Z$ 위에서 다항 공간 걸음으로 얻어진다.
7. (계수기) $\Sigma \subseteq B$이고 $\Sigma$의 원소를 한 번씩 적은 열 $a_0, \dots, a_{b-1}$($b \ge 1$)을 정하자. 함수 $\operatorname{tick} : \Sigma^* \to \Sigma^*$를 다음으로 정한다.
   $$
   \begin{aligned}
   &\operatorname{tick}(\varepsilon) = \varepsilon, \\
   &\operatorname{tick}(y a_i) = y a_{i+1} \\
   &\qquad (0 \le i < b - 1), \\
   &\operatorname{tick}(y a_{b-1}) = \operatorname{tick}(y) a_0
   \end{aligned}
   $$
   - (i) $r$가 수이고 $y_0 = a_0^r$, $y_{j+1} = \operatorname{tick}(y_j)$라 하면, $y_0, y_1, \dots, y_{b^r - 1}$에는 길이가 $r$인 $\Sigma$ 위의 단어가 한 번씩 모두 나온다. $y_{b^r - 1} = a_{b-1}^r$이고 그다음은 $a_0^r$이다.
   - (ii) $w_i \in \Sigma^*$인 $(x, w)$ 전체 위에서 $\operatorname{tick}(w_i)$는 공간 $|w|$로 얻어지고 $|\operatorname{tick}(w_i)| = |w_i|$이다. $a_0 = 0$, $a_1 = 1$, $b = 2$이고 $w_i \notin \{1\}^*$이면 $\operatorname{val}(\operatorname{tick}(w_i)) = \operatorname{val}(w_i) + 1$이다. $w_i \in \{\operatorname{bin}(j) : j \ge 0\}$인 $(x, w)$ 전체 위에서 $\operatorname{bin}(\operatorname{val}(w_i) + 1)$도 공간 $|w|$로 얻어진다. $w_i \in \{0, 1\}^*$, $\operatorname{val}(w_i) \ge 1$인 $(x, w)$ 전체 위에서, 길이가 $|w_i|$이고 값이 $\operatorname{val}(w_i) - 1$인 $\{0, 1\}$ 위의 단어도 공간 $|w|$로 얻어진다.
   - (iii) (모든 단어 보기) $D \subseteq A^* \times (B^*)^{m+1}$의 원소를 $(x, w, y)$로 쓰고, $R \subseteq D$가 $D$ 위에서 공간 $S$로 판정된다고 하자. $u \in B^*$이고 $|y| = |u|$인 모든 $y \in \Sigma^*$에서 $(x, w, y) \in D$인 $(x, w, u)$ 전체의 집합을 $D^\Sigma$라 하고, 그런 $y$에 대한 $S(x, w, y)$ 가운데 가장 큰 것에 $|w| + |u|$를 더한 것을 $S^\Sigma(x, w, u)$라 하자. $D^\Sigma$ 위에서 다음은 공간 $S^\Sigma$로 할 수 있다. "$|y| = |u|$이고 $R(x, w, y)$인 $y \in \Sigma^*$가 있다"와 "$|y| = |u|$인 모든 $y \in \Sigma^*$에서 $R(x, w, y)$이다"를 판정하는 것, 그런 $y$의 개수 $c$의 이진 표기 $\operatorname{bin}(c)$를 얻는 것, 그런 $y$가 있으면 (i)의 차례에서 처음 것 $y$에 대하여 $1y$를, 없으면 $0$을 얻는 것.
   - (iv) $\operatorname{bin}(|x|)$와 $1^{\ell(|x|)}$은 $A^*$ 위에서 공간 $\ell(|x|)$로, $1^{|x|}$은 공간 $|x|$로 얻어진다.
   - (v) (입력의 글자) $A \subseteq B$라 하자. $w_i \in \{0, 1\}^*$인 $(x, w)$ 전체 위에서, $p = \operatorname{val}(w_i)$라 할 때 $1 \le p \le |x|$이면 $x$의 $p$번째 글자, 아니면 $\varepsilon$인 함수는 공간 $|w|$로 얻어진다. 따라서 모든 $s$에 대하여 $s$-공간 걸음으로 얻어진다.
8. (따름)
   - (i) $L \in \mathsf{PSPACE}$, $L \subseteq B^*$이고 $f : A^* \times (B^*)^m \to B^*$가 다항 공간 걸음으로 얻어지면, $f(x, w) \in L$은 다항 공간 걸음으로 판정된다. 특히 $f : A^* \to B^*$가 $\mathsf{FP}$의 원소이면 $\{x \in A^* : f(x) \in L\} \in \mathsf{PSPACE}$이다.
   - (ii) $R \subseteq A^* \times (B^*)^{m+1}$이 다항 공간 걸음으로 판정되고 $C$, $d$가 수, $p(n) = C n^d + C$라 하자. "$|y| = p(|x|)$이고 $R(x, w, y)$인 $y \in \{0, 1\}^*$가 있다"와 "$|y| = p(|x|)$인 모든 $y \in \{0, 1\}^*$에서 $R(x, w, y)$이다"는 $A^* \times (B^*)^m$ 위에서 다항 공간 걸음으로 판정되고, 그런 $y$의 개수의 이진 표기는 다항 공간 걸음으로 얻어진다.
   - (iii) $\mathsf{NP} \subseteq \mathsf{PSPACE}$이고 $\mathsf{coNP} \subseteq \mathsf{PSPACE}$이다.
:::

:::english
Turing machines, configurations, $\operatorname{tape}$, $\operatorname{out}$, the initial configuration $I_M$ and data letters are as in "Turing machine"; numbers, input alphabets, the number of cells used, polynomially bounded functions and characteristic functions are as in "time and space of a Turing machine". Programs with their halting state $h$ and stack configurations $[\![q, w]\!]$ are as in "building Turing machines from parts", and $\ell(n)$, $\operatorname{DSPACE}(s)$ and $\mathsf{PSPACE}$ as in "space complexity classes". $\mathsf{FP}$, $\mathsf{P}$ and polynomial bounds are as in "polynomial-time functions", $\mathsf{NP}$ and $\mathsf{coNP}$ as in "certificates and the class NP", $\operatorname{bin}$ as in "arithmetic on binary words", $\operatorname{val}$ is the value of a binary representation used there, $\operatorname{rev}$ is as in "reversal and homomorphisms", and words and languages as in "languages and operations on languages".

Here $A$ and $B$ are input alphabets with $0, 1 \in B$. Let $m \ge 0$; $(B^*)^m$ is the set of all sequences $w = (w_1, \dots, w_m)$ of $m$ words over $B$ (for $m = 0$ it consists of the empty sequence alone), and $|w| = |w_1| + \cdots + |w_m|$. Let $D \subseteq A^* \times (B^*)^m$, with elements written $(x, w)$. For $m = 0$ we identify $(x, (\,))$ with $x$. $S$ is a function from $D$ to numbers and $s$ a function from numbers to numbers.

**Running in space $S$.** A function $g : D \to (B^*)^m$ **runs in space $S$** on $D$ if there are a number $C$ and a program $M$ with $k \ge m + 1$ tapes ($k \ge 2$), all elements of $A$ and $B$ being data letters, such that for all $(x, w) \in D$ the following hold for the computation of $M$ from the stack configuration $[\![q_0, (x, w_1, \dots, w_m, \varepsilon, \dots, \varepsilon)]\!]$.
- (a) (labelled (가) in Korean) If $g(x, w) = (w'_1, \dots, w'_m)$, then $M$ halts in $[\![h, (x, w'_1, \dots, w'_m, \varepsilon, \dots, \varepsilon)]\!]$.
- (b) (labelled (나)) At every time tape $1$ is $\operatorname{tape}(x)$ and its head position is at most $|x| + 1$.
- (c) (labelled (다)) At every time the total number of cells used on tapes $2, \dots, k$ is at most $C \cdot S(x, w) + C$.

**Obtaining and deciding.** A function $f : D \to B^*$ is **obtained in space $S$** if the function with value $(w_1, \dots, w_m, f(x, w))$ at $(x, (w_1, \dots, w_m, \varepsilon))$, for $(x, w) \in D$, runs in space $S(x, w)$. A relation $R \subseteq D$ is **decided in space $S$** on $D$ if the function $\chi_R : D \to \{0, 1\}^*$, equal to $1$ if $(x, w) \in R$ and to $0$ otherwise, is obtained in space $S$.

**Two kinds of steps.** Whatever runs, is obtained or is decided in space $s(|x|) + |w|$ is said to do so by an **$s$-space step**. Whatever runs, is obtained or is decided in space $P(|x| + |w|)$ for some polynomial bound $P$ is said to do so by a **polynomial-space step**. In both cases no condition is put on the number of steps.

The following hold.

1. (Rules for joining) $g$, $f$ and $R$ are on $D$.
   - (i) If $D' \subseteq D$ and there is a number $K$ with $S \le K S' + K$ on $D'$, then a $g$ that runs in space $S$ on $D$ runs in space $S'$ on $D'$. If $g$ runs in space $S$, then $|w|$ and $|g(x, w)|$ are at most $C \cdot S(x, w) + C$ for some $C$. The same holds for $|w|$ and $|f(x, w)|$ if $f$ is obtained in space $S$.
   - (ii) (Other words alongside) Let $i_1, \dots, i_m$ be distinct elements of $\{1, \dots, m'\}$ and $D' \subseteq A^* \times (B^*)^{m'}$, with $(x, (v_{i_1}, \dots, v_{i_m})) \in D$ whenever $(x, v) \in D'$. If $g$ runs in space $S$ on $D$, then the function replacing $v_{i_1}, \dots, v_{i_m}$ by means of $g$ and leaving the other words as they are runs on $D'$ in space $S(x, (v_{i_1}, \dots, v_{i_m})) + |v|$. The same holds for $f$ and $R$.
   - (iii) (Sequential composition) If $g$ runs in space $S$ on $D$, $g' : D' \to (B^*)^m$ runs in space $S'$ on $D'$, and $(x, g(x, w)) \in D'$ for all $(x, w) \in D$, then the function with value $g'(x, g(x, w))$ runs on $D$ in space $S(x, w) + S'(x, g(x, w))$.
   - (iv) (Branching) If $R$ is decided in space $S$ on $D$, $g_1$ runs in space $S$ on $R$ and $g_2$ runs in space $S$ on $D - R$, then the function equal to $g_1$ on $R$ and to $g_2$ on $D - R$ runs in space $S$ on $D$. The same holds for functions being obtained.
   - (v) (Substitution) Let $f_1, \dots, f_p$ be obtained in space $S$ on $D$. If $p = m$, the function with value $(f_1(x, w), \dots, f_m(x, w))$ runs in space $S$. If $f'$ is obtained in space $S'$ on $D' \subseteq A^* \times (B^*)^p$ and always $(x, (f_1(x, w), \dots, f_p(x, w))) \in D'$, then $f'(x, (f_1(x, w), \dots, f_p(x, w)))$ is obtained on $D$ in space $S(x, w) + S'(x, (f_1(x, w), \dots, f_p(x, w)))$.
   - (vi) (Logic) If $R$ and $R'$ are decided in space $S$ on $D$, so are $D - R$, $R \cap R'$ and $R \cup R'$.
2. (Parts) Let $1 \le i, j \le m$, $a \in B$, $u \in B^*$, $E \subseteq B$. The following can be done on $A^* \times (B^*)^m$ in space $|w|$.
   - (i) Obtaining $u$, $w_i$, $w_i w_j$, $w_i a$, $\operatorname{rev}(w_i)$, $a^{|w_i|}$, the last letter of $w_i$ ($\varepsilon$ if $w_i = \varepsilon$), and $w_i$ with its last letter removed ($\varepsilon$ if $w_i = \varepsilon$).
   - (ii) Deciding $w_i = w_j$, $w_i = \varepsilon$, "the last letter of $w_i$ is $a$", and $w_i \in E^*$.

   Moreover, if $A \subseteq B$, then $x$ is obtained in space $|x| + |w|$.
3. (Obtaining by machines)
   - (i) Let $M$ be a machine with $k \ge 2$ tapes, $k \ge m + 1$, all elements of $A$ and $B$ being data letters of $M$. Suppose that for all $(x, w) \in D$ the computation from $I_M(x, w_1, \dots, w_m)$ halts, tape $1$ is $\operatorname{tape}(x)$ with head position at most $|x| + 1$ at every time, and the total number of cells used on tapes $2, \dots, k$ is at most $S(x, w)$. If the word read on the last tape at halting is $f(x, w) \in B^*$, then $f$ is obtained on $D$ in space $S(x, w) + |w|$. If the set of halting states of $M$ is $\{q_+, q_-\}$ and $M$ halts in $q_+$ if $(x, w) \in R$ and in $q_-$ otherwise, then $R$ is decided on $D$ in space $S(x, w) + |w|$.
   - (ii) For $L \subseteq A^*$, $L \in \operatorname{DSPACE}(s)$ if and only if $L$ is decided on $A^*$ ($m = 0$) in space $s(|x|)$.
   - (iii) If $L \in \operatorname{DSPACE}(s)$ and $L \subseteq B^*$, then $w_i \in L$ is decided on $A^* \times (B^*)^m$ in space $s(|w_i|) + |w|$.
   - (iv) If $f : A^* \times (B^*)^m \to B^*$ is in $\mathsf{FP}$, then $f$ is obtained by a polynomial-space step. If $R \subseteq A^* \times (B^*)^m$ is in $\mathsf{P}$, then $R$ is decided by a polynomial-space step.
4. (The two kinds of steps)
   - (i) If everything given in (ii)–(vi) of (1) is an $s$-space step, then so is what is built, and if everything given is a polynomial-space step, then so is what is built.
   - (ii) (i) and (ii) of (2) are $s$-space steps for every $s$. If there is a number $K$ with $s(n) \le K s'(n) + K$ for all $n$, then $s$-space steps are $s'$-space steps, and if $s$ is polynomially bounded, then $s$-space steps are polynomial-space steps.
   - (iii) For $L \subseteq A^*$, $L \in \operatorname{DSPACE}(s)$ if and only if $L$ is decided on $A^*$ by an $s$-space step, and $L \in \mathsf{PSPACE}$ if and only if $L$ is decided on $A^*$ by a polynomial-space step. If $L \subseteq B^*$ and $L \in \mathsf{PSPACE}$, then $w_i \in L$ is decided on $A^* \times (B^*)^m$ by a polynomial-space step.
5. (Iteration) Let $R \subseteq D$ be decided in space $S$ on $D$, let $g : D - R \to (B^*)^m$ run in space $S$, and let $(x, g(x, w)) \in D$ for $(x, w) \in D - R$. For $(x, w) \in D$ let $z_0 = w$ and continue $z_{j+1} = g(x, z_j)$ as long as $(x, z_j) \notin R$. Let $D_0$ be the set of all $(x, w)$ that reach a $p$ with $(x, z_p) \in R$; on $D_0$ write $\operatorname{it}(x, w)$ for $z_p$ and $S^{\max}(x, w)$ for the largest of $S(x, z_0), \dots, S(x, z_p)$.
   - (i) $\operatorname{it}$ runs in space $S^{\max}$ on $D_0$, however large $p$ is.
   - (ii) Let $D_1 \subseteq D_0$. If $R$ and $g$ are $s$-space steps and there is a number $K$ with $|z_j| \le K(s(|x|) + |w|) + K$ for all $(x, w) \in D_1$ and $0 \le j \le p$, then $\operatorname{it}$ runs on $D_1$ by an $s$-space step. If $R$ and $g$ are polynomial-space steps and there is a polynomial bound $P$ with always $|z_j| \le P(|x| + |w|)$, then $\operatorname{it}$ runs on $D_1$ by a polynomial-space step.
6. (Recursion of bounded depth) Let $q \ge 1$ and $Z \subseteq A^* \times (B^*)^q$; for an element $(x, z)$ of $Z$ call $z$ a **frame**. Let $\kappa : Z \to \{\varepsilon, 0, 1\}$ be a function and let $\operatorname{ch}$, $\operatorname{nx}_0$, $\operatorname{nx}_1$ be functions from $Z' = \{(x, z) \in Z : \kappa(x, z) = \varepsilon\}$ to $(B^*)^q$ such that $(x, \operatorname{ch}(x, z))$, $(x, \operatorname{nx}_0(x, z))$ and $(x, \operatorname{nx}_1(x, z))$ are in $Z$ whenever $(x, z) \in Z'$. Suppose moreover that there are functions $\delta$, $\mu$ from $Z$ to numbers such that for all $(x, z) \in Z'$ and $v \in \{0, 1\}$
   $$
   \begin{aligned}
   &\delta(x, \operatorname{ch}(x, z)) < \delta(x, z), \\
   &\delta(x, \operatorname{nx}_v(x, z)) \le \delta(x, z), \\
   &\mu(x, \operatorname{nx}_v(x, z)) < \mu(x, z).
   \end{aligned}
   $$
   - (i) There is exactly one function $\Phi : Z \to \{0, 1\}$ with the following property. If $\kappa(x, z) \ne \varepsilon$, then $\Phi(x, z) = \kappa(x, z)$; if $\kappa(x, z) = \varepsilon$ and $v = \Phi(x, \operatorname{ch}(x, z))$, then $\Phi(x, z) = \Phi(x, \operatorname{nx}_v(x, z))$.
   - (ii) Let $\lambda$, $\sigma$ be functions from $A^*$ to numbers with $|z| \le \lambda(x)$ for all $(x, z) \in Z$. If $\kappa$ is obtained on $Z$ in space $\sigma(x)$ and $\operatorname{ch}$, $\operatorname{nx}_0$, $\operatorname{nx}_1$ run on $Z'$ in space $\sigma(x)$, then $\Phi$ is obtained on $Z$ in space
     $$
     \begin{aligned}
     &(\delta(x, z) + 1)(\lambda(x) + 1) \\
     &\quad + \sigma(x).
     \end{aligned}
     $$
   - (iii) Suppose that $\kappa$, $\operatorname{ch}$, $\operatorname{nx}_0$, $\operatorname{nx}_1$ are $s$-space steps and that there are a number $K$ and a function $r$ from numbers to numbers with $|z| \le K s(|x|) + K$ and $\delta(x, z) \le r(|x|)$ for all $(x, z) \in Z$. If $s'$ is a function with $s'(n) \ge (r(n) + 1)(s(n) + 1)$ for all $n$, then $\Phi$ is obtained on $Z$ in space $s'(|x|)$. If the four are polynomial-space steps and for some polynomial bound $P$ always $|z| \le P(|x|)$ and $\delta(x, z) \le P(|x|)$ on $Z$, then $\Phi$ is obtained on $Z$ by a polynomial-space step.
7. (Counters) Let $\Sigma \subseteq B$ and fix a sequence $a_0, \dots, a_{b-1}$ ($b \ge 1$) listing each element of $\Sigma$ once. Define $\operatorname{tick} : \Sigma^* \to \Sigma^*$ by
   $$
   \begin{aligned}
   &\operatorname{tick}(\varepsilon) = \varepsilon, \\
   &\operatorname{tick}(y a_i) = y a_{i+1} \\
   &\qquad (0 \le i < b - 1), \\
   &\operatorname{tick}(y a_{b-1}) = \operatorname{tick}(y) a_0.
   \end{aligned}
   $$
   - (i) Let $r$ be a number, $y_0 = a_0^r$ and $y_{j+1} = \operatorname{tick}(y_j)$. Then every word of length $r$ over $\Sigma$ occurs exactly once among $y_0, y_1, \dots, y_{b^r - 1}$. We have $y_{b^r - 1} = a_{b-1}^r$, and the next one is $a_0^r$.
   - (ii) On the set of all $(x, w)$ with $w_i \in \Sigma^*$, $\operatorname{tick}(w_i)$ is obtained in space $|w|$, and $|\operatorname{tick}(w_i)| = |w_i|$. If $a_0 = 0$, $a_1 = 1$, $b = 2$ and $w_i \notin \{1\}^*$, then $\operatorname{val}(\operatorname{tick}(w_i)) = \operatorname{val}(w_i) + 1$. On the set of all $(x, w)$ with $w_i \in \{\operatorname{bin}(j) : j \ge 0\}$, $\operatorname{bin}(\operatorname{val}(w_i) + 1)$ is obtained in space $|w|$. On the set of all $(x, w)$ with $w_i \in \{0, 1\}^*$ and $\operatorname{val}(w_i) \ge 1$, the word over $\{0, 1\}$ of length $|w_i|$ and value $\operatorname{val}(w_i) - 1$ is obtained in space $|w|$.
   - (iii) (Looking at all words) Write the elements of $D \subseteq A^* \times (B^*)^{m+1}$ as $(x, w, y)$ and let $R \subseteq D$ be decided in space $S$ on $D$. Let $D^\Sigma$ be the set of all $(x, w, u)$ with $u \in B^*$ such that $(x, w, y) \in D$ for all $y \in \Sigma^*$ with $|y| = |u|$, and let $S^\Sigma(x, w, u)$ be $|w| + |u|$ plus the largest of $S(x, w, y)$ for these $y$. The following can be done on $D^\Sigma$ in space $S^\Sigma$: deciding "there is $y \in \Sigma^*$ with $|y| = |u|$ and $R(x, w, y)$" and "$R(x, w, y)$ for all $y \in \Sigma^*$ with $|y| = |u|$"; obtaining the binary representation $\operatorname{bin}(c)$ of the number $c$ of such $y$; and obtaining $1y$ for the first such $y$ in the order of (i) if there is one, and $0$ otherwise.
   - (iv) $\operatorname{bin}(|x|)$ and $1^{\ell(|x|)}$ are obtained on $A^*$ in space $\ell(|x|)$, and $1^{|x|}$ in space $|x|$.
   - (v) (Letters of the input) Let $A \subseteq B$. On the set of all $(x, w)$ with $w_i \in \{0, 1\}^*$, the function which, for $p = \operatorname{val}(w_i)$, equals the $p$-th letter of $x$ if $1 \le p \le |x|$ and $\varepsilon$ otherwise is obtained in space $|w|$. Hence it is obtained by an $s$-space step for every $s$.
8. (Corollaries)
   - (i) If $L \in \mathsf{PSPACE}$, $L \subseteq B^*$ and $f : A^* \times (B^*)^m \to B^*$ is obtained by a polynomial-space step, then $f(x, w) \in L$ is decided by a polynomial-space step. In particular, if $f : A^* \to B^*$ is in $\mathsf{FP}$, then $\{x \in A^* : f(x) \in L\} \in \mathsf{PSPACE}$.
   - (ii) Let $R \subseteq A^* \times (B^*)^{m+1}$ be decided by a polynomial-space step, let $C$, $d$ be numbers and $p(n) = C n^d + C$. Then "there is $y \in \{0, 1\}^*$ with $|y| = p(|x|)$ and $R(x, w, y)$" and "$R(x, w, y)$ for all $y \in \{0, 1\}^*$ with $|y| = p(|x|)$" are decided on $A^* \times (B^*)^m$ by polynomial-space steps, and the binary representation of the number of such $y$ is obtained by a polynomial-space step.
   - (iii) $\mathsf{NP} \subseteq \mathsf{PSPACE}$ and $\mathsf{coNP} \subseteq \mathsf{PSPACE}$.
:::

## 직관

칠판 하나로 긴 계산을 한다고 합시다. 한 단계를 마치면 다음 단계에 필요한 것만 남기고 나머지를 지웁니다. 단계가 천 번이어도 칠판은 가장 넓게 쓴 한 단계만큼만 크면 됩니다. 시간은 단계마다 든 시간을 더하지만, 공간은 단계마다 쓴 공간 가운데 가장 큰 것입니다. (5)가 이것을 말합니다. 되풀이하는 횟수 $p$가 식에 나오지 않는다는 것이 핵심입니다.

이 항목은 전이표를 다시 적지 않으려고 만든 도구 상자입니다. 입력 $x$는 테이프 $1$에 두고 읽기만 합니다. 작업 테이프의 단어 $w_1, \dots, w_m$은 프로그램의 변수처럼 생각하면 됩니다. 한 걸음은 이 변수들을 새 값으로 바꾸는 일이고, 그 일을 하는 동안 빌려 쓴 테이프는 비워서 돌려줍니다. 돌려주지 않으면 되풀이할 때마다 찌꺼기가 쌓이기 때문입니다.

두 가지 걸음은 쓸 곳이 다릅니다. $s$-공간 걸음은 칸이 $s(n)$과 변수의 길이의 일차식 이하입니다. 변수의 길이가 $s(n)$의 상수배이면 칸도 $s(n)$의 상수배이고, 걸음을 이어도 여전히 그렇습니다. 로그 공간처럼 아주 좁은 곳에서 필요한 것은 이쪽입니다. 다항 공간 걸음은 다항식이면 무엇이든 좋다고 하는 느슨한 쪽입니다. 다항 시간 함수는 다항 공간 걸음이지만, 정해 둔 $s$에 대하여 늘 $s$-공간 걸음인 것은 아닙니다. 아래의 반례에서 봅니다.

재귀에서는 하던 일을 잠시 접어 두고 작은 문제를 먼저 풉니다. 접어 둔 일은 어디까지 했는지를 쪽지에 적어 쌓아 둡니다. 이 쪽지가 줄이고, 쌓인 쪽지의 수가 깊이입니다. $\kappa$는 지금 쪽지만 보고 답할 수 있는지를 말합니다. 답할 수 없으면 $\operatorname{ch}$가 먼저 풀 작은 문제를 주고, 그 답 $v$를 받으면 $\operatorname{nx}_v$가 쪽지를 고쳐 적습니다. 작은 문제를 모두 몇 번 푸는지는 엄청나게 많을 수 있지만, 한순간에 쌓여 있는 쪽지는 깊이보다 많지 않습니다. 그래서 칸은 깊이와 쪽지의 길이를 곱한 만큼이면 됩니다.

$\delta$와 $\mu$는 이 일이 끝난다는 보증입니다. 작은 문제로 내려가면 $\delta$가 줄고, 같은 문제에 머물러 쪽지를 고치면 $\mu$가 줍니다. 기계가 이 두 수를 계산할 필요는 없습니다. 증명에서만 씁니다.

계수기는 자동차의 주행 거리계와 같습니다. 끝자리가 마지막 글자이면 처음 글자로 돌리고 그 앞자리를 올립니다. 길이가 $r$인 단어 $b^r$개를 차례로 모두 보는 데 드는 칸은 단어 하나를 적을 만큼입니다. 증명서를 모두 확인하는 일은 시간이 많이 들지만 공간은 적게 든다는 것, 곧 $\mathsf{NP} \subseteq \mathsf{PSPACE}$가 여기에서 나옵니다.

## 증명

:::idea
공간은 다시 쓸 수 있으므로, 차례로 이은 일의 칸은 테이프마다 부품들의 칸 가운데 가장 큰 것이다. 재귀는 줄을 한 테이프에 쌓아 두고 맨 위의 줄만 고치는 되풀이로 바꾼다.
:::

:::hint
부품이 끝날 때 빌린 테이프를 비우고 머리를 단어의 끝에 두게 하면, 다음 부품은 앞에서 무슨 일이 있었는지 알 필요가 없다. 테이프마다 쓴 칸의 가장 큰 수를 보고, 마지막에 테이프의 개수를 곱한다.
:::

:::hint
재귀에서는 더 일반적인 것을 귀납법으로 보인다. 더미에 이미 무엇이 쌓여 있든, 맨 위에서 시작한 계산은 그 아래를 건드리지 않고 답을 들고 같은 높이로 돌아온다.
:::

:::hint
$\delta$에 대한 귀납법 안에서 $\mu$에 대한 귀납법을 쓴다.
:::

:::proof
[[turing-machine|튜링 기계]]의 번호는 "TM", [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS", [[building-turing-machines|튜링 기계 이어 붙이기]]의 번호는 "BT", [[space-complexity-classes|공간 복잡도 모임]]의 번호는 "SC", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 거듭제곱의 계산은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)이고, 귀납법은 [[mathematical-induction|수학적 귀납법]]의 것이다.

진술의 (가)–(다)를 만족하는 프로그램을 "$g$의 프로그램"이라 하고, 그 테이프 $m + 2, \dots, k$를 빌리는 테이프라 한다.

**칸을 세는 방법.** 다음 세 가지를 되풀이해 쓴다.
- (ㄱ) 흐름표로 이은 기계가 부품들을 차례로 돌 때, 한 테이프에서 쓴 칸의 수는 부품마다 그 테이프에서 쓴 칸의 수 가운데 가장 큰 것이다(BT (10)). 따라서 어느 부품도 테이프 $2, \dots, k$에서 모두 합쳐 $U$칸보다 많이 쓰지 않으면, 이은 기계는 모두 합쳐 $(k - 1)U$칸 이하를 쓴다. 부품의 개수는 상관없다. 또 부품마다 테이프 $1$이 $\operatorname{tape}(x)$이고 머리가 $|x| + 1$ 이하인 칸에 있으면 이은 기계도 그렇다(BT (1)의 (i)).
- (ㄴ) 더미 배치에서 시작해 $t$걸음에 멈추는 계산은 테이프 $i$에서 $|w_i| + t + 1$칸 이하를 쓴다(TM (3)의 (i)). BT (8)의 부품은 걸음 수가 단어들의 길이의 일차식 이하이므로 칸도 그렇다.
- (ㄷ) 테이프를 옮긴 기계가 도는 동안 나머지 테이프와 그 머리는 그대로이다(TM (5)의 (i)). 더미 배치에서 단어 $v_j$가 있는 그런 테이프에서 쓴 칸은 $|v_j| + 1$이고, 빈 테이프에서는 $1$이다.

**(1)** (i) $C S + C \le CK S' + (CK + C)$이다. 둘째 문장은 처음 배치와 멈춤 배치에서 테이프 $j + 1$의 머리가 각각 칸 $|w_j|$와 칸 $|w'_j|$에 있어 쓴 칸이 $|w_j| + 1$과 $|w'_j| + 1$ 이상이기 때문이다. $f$에서도 같다.

(ii) $g$의 프로그램의 테이프가 $k$개라 하자. 테이프가 $k + m' - m$개인 기계에서 테이프 $1$을 $1$로, $j + 1$을 $i_j + 1$로($1 \le j \le m$), 빌리는 테이프를 $m' + 2$부터의 테이프로 옮긴다. BT (7)의 (ii)에 의해 원하는 함수가 실행되고, (ㄷ)에 의해 칸은 $C S + C + |v| + m'$ 이하이다. $f$는 답을 둘 테이프도 함께 옮기고, $R$은 $\chi_R$에 대하여 쓴다.

(iii) 두 프로그램의 테이프의 개수를 (ii)처럼 빈 테이프를 더해 같은 수 $k$로 맞추고 BT (3)으로 잇는다. (ㄱ)에 의해 칸은 두 상한의 합의 $k - 1$배 이하이다.

(iv) 답을 둘 테이프 $o$를 하나 더한다. (ii)로 $o$에 $\chi_R(x, w)$를 얻고, $o$의 마지막 글자를 보고 갈라져(BT (4)) $1$이면 $o$에서 한 글자를 지우고 $g_1$을, $0$이면 $o$에서 한 글자를 지우고 $g_2$를 실행한다. $g_1$과 $g_2$가 돌 때 $o$는 비어 있다. 칸은 (ㄱ)과 (i)에 의해 $S$의 상수배에 상수를 더한 것 이하이다. $f_1$이 $R$ 위에서, $f_2$가 $D - R$ 위에서 얻어질 때는 (iv)를 단어가 $m + 1$개인 두 함수에 쓴다.

(v) 새 테이프 $o_1, \dots, o_p$에 $f_1(x, w), \dots, f_p(x, w)$를 (ii)로 차례로 얻는다. 곁의 단어의 길이는 (i)에 의해 $S$의 상수배에 상수를 더한 것 이하이므로 칸도 그렇다. 앞의 경우에는 $w_1, \dots, w_m$을 비우고, $o_j$를 임시 테이프로 뒤집어 옮긴 뒤 다시 뒤집어 $w_j$의 테이프로 옮긴다(BT (8)의 (ii), (iii)). 뒤의 경우에는 $f'$을 $o_1, \dots, o_p$에 써서 답을 얻고 $o_1, \dots, o_p$를 비운다. (ㄴ)에 의해 이 부품들의 칸은 옮기거나 비우는 단어의 길이의 일차식 이하이다. (ㄱ)으로 모은다.

(vi) $0$이나 $1$을 붙이는 프로그램은 BT (8)의 (i)이고 칸은 $|w|$의 일차식 이하이므로, (i)에 의해 상수함수 $0$, $1$은 공간 $S$로 얻어진다. $D - R$은 (iv)를 $f_1 = 0$, $f_2 = 1$로 쓴 것이다. $R \cap R'$은 $R$에서 $\chi_{R'}$, $D - R$에서 $0$이고, $R \cup R' = D - ((D - R) \cap (D - R'))$이다.

**(2)** 모두 걸음 수가 $|w|$의 일차식 이하인 프로그램이므로 (ㄴ)을 쓴다. 답을 둘 테이프가 $o$이고 $s$, $t$는 빌리는 테이프이다. (i) $u$는 BT (8)의 (i), $w_i$와 $w_i w_j$는 BT (8)의 (iv)이다($i = j$이면 두 번 복사한다). $w_i a$는 복사하고 $a$를 붙인다. $\operatorname{rev}(w_i)$는 $w_i$를 $o$와 $s$로 뒤집어 옮긴 뒤 $s$를 $w_i$로 뒤집어 옮긴다. $a^{|w_i|}$은 $w_i$를 $s$에 복사하고, $s$를 훑으며 글자마다 $o$에 $a$를 붙인다(BT (6)). 마지막 글자는 BT (4)로 갈라져 그 글자를 붙인다. 마지막 글자를 지운 단어는 복사하고 한 글자를 지운다(BT (2)의 (iii)). (ii) $w_i = w_j$는 $i \ne j$이면 BT (8)의 (v)이고 $i = j$이면 상수 $1$이다. $w_i = \varepsilon$과 마지막 글자는 BT (4)이다. $w_i \in E^*$는 $w_i$를 $s$에 복사하고, $s$의 마지막 글자가 $E$의 원소인 동안 지우고(BT (5)), $s$의 마지막 글자가 ${\blacktriangleright}$인지에 따라 $1$ 또는 $0$을 붙인 뒤 $s$를 비운다.

$x$를 얻는 것은 (3)의 (i)을 쓴다. 테이프가 $m + 2$개이고, 첫 걸음에 테이프 $1$과 $m + 2$의 머리를 오른쪽으로 한 칸 옮기고, 그 뒤로는 테이프 $1$에서 읽은 글자가 $\square$가 아니면 그 글자를 테이프 $m + 2$에 쓰고 두 머리를 오른쪽으로 한 칸 옮기고, $\square$이면 멈추는 기계를 쓴다. 나머지 머리는 움직이지 않는다. 칸은 $|x| + 2 + m$이다.

**(3)** (i) 테이프 $1$, $w_1, \dots, w_m$의 테이프 $2, \dots, m + 1$, 답을 둘 테이프 $o$, 빌리는 테이프 $b$와 $t_2, \dots, t_k$가 있는 프로그램을 만든다. $M$의 테이프 $1$은 테이프 $1$이, $M$의 테이프 $i \ge 2$는 $t_i$가 맡는다. $\square' \notin \Gamma \cup B$인 정수 $\square'$를 정한다($\Gamma$는 $M$의 글자의 집합이다). $M'$은 $M$과 같이 움직이되, 테이프 $2, \dots, k$에서 $\square'$를 읽으면 $\square$를 읽은 것으로 보고 $\square$를 쓸 자리에 $\square'$를 쓰는 기계이다. 시각에 대한 귀납법으로 $M'$과 $M$은 같은 시각에 상태와 머리의 자리가 같고, $M'$의 테이프에서 $\square'$를 $\square$로 바꾼 것이 $M$의 테이프이다. 다음을 BT (1)로 잇는다.
- (a) $1 \le i \le m$마다 $w_i$를 $b$를 빌려 $t_{i+1}$에 복사한다.
- (b) 테이프 $1$, $t_2, \dots, t_k$의 머리를 칸 $0$으로 보낸다(BT (9)의 (ii)와 BT (7)의 (i)).
- (c) $M'$을 테이프 $1$, $t_2, \dots, t_k$에서 돌린다.
- (d) 이 테이프들에서 $\square$를 읽지 않는 머리는 오른쪽으로 한 칸 옮기고 $\square$를 읽는 머리는 그대로 두는 걸음을 되풀이하다가, 모두 $\square$를 읽으면 모두 왼쪽으로 한 칸 옮기고 멈춘다.
- (e) $f$를 얻을 때는, $t_k$를 $b$로 뒤집어 옮기고, $b$의 마지막 글자가 ${\blacktriangleright}$도 $\square'$도 아닌 동안 그 글자를 지우며 $o$에 붙이고, $b$를 비운다. $R$을 판정할 때는 (c)의 두 멈춤 상태에서 (d)와 (f)를 저마다 하나씩 이어 가고 마지막에 $o$에 $1$ 또는 $0$을 붙인다.
- (f) $t_2, \dots, t_k$를 비운다.

(b)가 끝나면 테이프 $1$, $t_2, \dots, t_k$는 $I_{M'}(x, w_1, \dots, w_m)$의 것이다. (c)가 끝났을 때를 보자. $M'$은 테이프 $2, \dots, k$에 $\square$를 쓰지 않는다. 테이프 $i$의 머리는 칸 $0$에서 시작해 한 번에 한 칸까지 움직이므로, 멈추기 전에 있던 칸은 칸 $0$부터 이어진 칸들이고 그 칸들에는 $\square$가 없다. 처음에 $\square$가 없던 칸도 칸 $0$부터 이어져 있다. 따라서 $t_i$는 어떤 단어 $v_i$의 $\operatorname{tape}(v_i)$이고, 머리는 $|v_i| + 1$ 이하인 칸에 있다. $|v_i| \le S(x, w) + |w|$이다. 테이프 $1$의 머리도 $|x| + 1$ 이하인 칸에 있다. 그래서 (d)가 끝나면 더미 배치가 된다. (e)에서 $b$에는 $\operatorname{rev}(v_k)$가 있으므로 $v_k$의 글자가 처음부터 차례로 지워지고, $o$에는 $v_k$에서 첫 $\square'$ 앞까지의 단어, 곧 $M$의 마지막 테이프에서 읽는 단어 $f(x, w)$가 적힌다. (f)가 끝나면 $o$ 말고는 처음의 더미 배치와 같다.

(b)와 (d)의 처음 상태는 멈춤 상태가 아니고, (a)와 (c)의 다음은 이 둘이므로 BT (1)의 조건 (∗)를 만족하게 이을 수 있다. 칸은 (c)에서 $S(x, w)$에 남은 테이프의 $|w| + m + 2$를 더한 것 이하이고, 다른 부품에서는 $|w|$와 $|v_2|, \dots, |v_k|$의 일차식 이하이므로 (ㄱ)에 의해 공간 $S(x, w) + |w|$로 한 것이다. (나)는 $M$에 대한 가정과 (b), (d)의 움직임에서 나온다.

(ii) $L \in \operatorname{DSPACE}(s)$이면 SC (3)의 (iii)에 의해 $A$ 위의 언어 $L$을 $C s(n) + C$칸 안에 결정하는 기계가 있고, TS (4)의 (iv)에 의해 테이프 $1$의 조건이 성립하므로 $m = 0$인 (i)을 쓴다. 거꾸로 $\chi_L$의 프로그램이 있다고 하자. 테이프 $1$의 머리를 오른쪽으로 $\square$를 읽을 때까지 옮기고 왼쪽으로 한 칸 옮기는 기계, 이 프로그램, 그리고 답을 둔 테이프의 글자가 $1$이면 $q_+$로, 아니면 $q_-$로 한 걸음에 멈추는 기계를 BT (1)로 잇는다. $I_M(x)$에서 작업 테이프는 비어 있고 머리가 칸 $0$에 있으므로 첫 기계 뒤의 배치는 더미 배치이다. 이은 기계는 $L$을 결정하고, 어떤 $C$에 대하여 쓴 공간이 $C s(n) + C$ 이하이다. 테이프 $1$은 늘 $\operatorname{tape}(x)$이고 머리가 $n + 1$ 이하인 칸에 있으므로 SC (2)에 의해 입력을 고치지 않는 기계로 바꿀 수 있다.

(iii) SC (3)의 (iii)에 의해 $B$ 위의 언어 $L$을 $C s(n) + C$칸 안에 결정하는 기계가 있다. 그 입력 테이프를 테이프 $i + 1$로, 작업 테이프를 $m + 2$부터의 테이프로 옮긴 기계(BT (7)의 (i))는 테이프 $1$을 건드리지 않는다. TS (4)의 (iv)에 의해 테이프 $i + 1$에서 쓰는 칸은 $|w_i| + 2$ 이하이다. 이 기계에 (i)을 쓴다. 쓴 칸은 $C s(|w_i|) + C + |w_i| + 2 + m$ 이하이다.

(iv) $B$를 $A \cup B$로 늘려도 된다. (2)의 마지막 문장으로 $x$를 새 테이프 $X$에 얻는다. $f$의 깨끗한 프로그램을 PF (3)으로 $X$, $w_1, \dots, w_m$과 빈 테이프들에서 돌리고 $X$를 비운다. 이 프로그램의 걸음 수는 다항 상한 $P(|x| + |w|)$ 이하이므로 (ㄴ)에 의해 테이프마다 쓴 칸은 $|x| + |w| + P(|x| + |w|) + 1$ 이하이고, 도는 동안 테이프 $1$은 그대로이다. TS (2)의 (iv)에 의해 모든 상한을 하나의 다항 상한으로 누른다. $R$은 $\chi_R$에 대하여 쓴다.

**(4)** (i) $s$-공간 걸음 $g$가 공간 $s(|x|) + |w|$로 실행되면, (1)의 (i)에 의해 $|g(x, w)| \le C(s(|x|) + |w|) + C$이다. 그래서 (1)의 (iii)의 $S'(x, g(x, w)) = s(|x|) + |g(x, w)|$는 $s(|x|) + |w|$의 상수배에 상수를 더한 것 이하이고, (1)의 (i)을 쓴다. (v)에서도 값의 길이를 같은 방법으로 누른다. (ii)에서는 $s(|x|) + |(v_{i_1}, \dots, v_{i_m})| + |v| \le 2(s(|x|) + |v|)$이다. (iv)와 (vi)은 공간을 바꾸지 않는다. 다항 공간 걸음에서는 다항 상한에 다항 상한을 넣은 것과 더한 것이 다시 다항 상한 이하라는 TS (2)의 (ii)–(iv)를 쓴다.

(ii) $|w| \le s(|x|) + |w|$이다. 둘째는 (1)의 (i)이다. $s$가 다항식으로 유계이면 TS (2)의 (iv)의 다항 상한 $P_0$에 대하여 $s(|x|) + |w| \le P_0(|x| + |w|) + |x| + |w|$이고, 이것도 다항 상한 이하이다.

(iii) $m = 0$이면 $s(|x|) + |w| = s(|x|)$이므로 첫째는 (3)의 (ii)이다. $L \in \mathsf{PSPACE}$이면 $L \in \operatorname{DSPACE}(n^d)$인 $d$가 있어 (3)의 (ii)에 의해 다항 공간 걸음으로 판정된다. 거꾸로 공간 $P(|x|)$로 판정되면 (3)의 (ii)에 의해 $L \in \operatorname{DSPACE}(P)$이고, $P(n) = C n^d + C$, $d \ge 1$이면 SC (3)의 (i)에 의해 $L \in \operatorname{DSPACE}(n^d)$이다. 마지막 문장은 (3)의 (iii)에서 나온다. $|w_i|^d \le (|x| + |w|)^d$이기 때문이다.

**(5)** (i) 새 테이프 $o$를 두고 다음을 차례로 한다. $o$에 $\chi_R(x, w)$를 얻는다. $o$의 마지막 글자가 $0$인 동안 "$o$에서 한 글자를 지우고, $g$를 실행하고, $o$에 $\chi_R$을 얻는다"를 되풀이한다. $o$에서 한 글자를 지운다. 되풀이의 몸통은 (1)의 (ii)와 (iii)에 의해, $(x, z) \in D - R$이고 $o$에 $0$이 있는 더미 배치를 $(x, g(x, z)) \in D$와 $\chi_R(x, g(x, z))$가 있는 더미 배치로 바꾼다. 그러므로 $V = \{(x, z, \chi_R(x, z), \varepsilon, \dots, \varepsilon) : (x, z) \in D\}$에 BT (5)를 쓸 수 있고, 되풀이가 정의되는 것은 정확히 $(x, w) \in D_0$일 때이며 그때 결과는 $\operatorname{it}(x, w)$와 $1$이다.

$z_j$($j < p$)에서 시작한 몸통이 쓰는 칸은 어떤 $C$에 대하여 $C(S(x, z_j) + S(x, z_{j+1})) + C$ 이하이고 $C$는 $x$, $w$, $j$에 달려 있지 않다. 이것은 $2C S^{\max}(x, w) + C$ 이하이다. 처음에 $\chi_R$을 얻는 일과 끝에 한 글자를 지우는 일의 칸도 $S^{\max}$의 일차식 이하이다. BT (5)가 $o$의 글자를 보는 걸음에서는 머리가 움직이지 않는다. (ㄱ)에 의해 모두 합쳐 쓴 칸은 $S^{\max}(x, w)$의 상수배에 상수를 더한 것 이하이고, 그 상수는 테이프의 개수와 부품만으로 정해진다.

(ii) $S(x, z_j) = s(|x|) + |z_j| \le (K + 1)(s(|x|) + |w|) + K$이므로 (i)과 (1)의 (i)을 쓴다. 다항 공간 걸음에서 $R$과 $g$의 공간이 $P_1(|x| + |w|)$이면 $S^{\max}(x, w) \le P_1(|x| + P(|x| + |w|))$이고 이것은 $|x| + |w|$의 다항 상한 이하이다.

**(6)** (i) 수 $d$, $e$에 대하여
$$
\begin{aligned}
Z_{d, e} = \{&(x, z) \in Z : \\
&\delta(x, z) < d\text{이거나,} \\
&\delta(x, z) = d\text{이고 } \mu(x, z) < e\}
\end{aligned}
$$
로 둔다. $(x, z) \in Z_{d,e}$이고 $\kappa(x, z) = \varepsilon$이면 $\operatorname{ch}$, $\operatorname{nx}_0$, $\operatorname{nx}_1$의 값도 가정에 의해 $Z_{d, e}$의 줄이다. 그러므로 $Z_{d, e}$ 위의 함수가 (i)의 두 조건을 만족한다는 말이 뜻을 갖는다. 그런 함수가 $Z_{d,e}$마다 정확히 하나 있음을 $d$에 대한 귀납법과, $d$마다 $e$에 대한 귀납법으로 보인다. $Z_{0, 0} = \emptyset$이고 빈 함수뿐이다. $d \ge 1$이면 $Z_{d, 0}$은 $Z_{d-1, 0}, Z_{d-1, 1}, \dots$의 합집합이고, 이 집합들은 차례로 커진다. 그 위의 하나뿐인 함수들은 유일성에 의해 서로 제한이므로 하나로 합쳐지고, 합친 것이 하나뿐인 함수이다. $Z_{d, e}$에서 $Z_{d, e+1}$로 갈 때 새로 들어오는 것은 $\delta(x, z) = d$, $\mu(x, z) = e$인 줄이다. $\kappa(x, z) = \varepsilon$이면 $\operatorname{ch}(x, z)$는 $\delta$의 값이 $d$보다 작고, $\operatorname{nx}_v(x, z)$는 $\delta$의 값이 $d$보다 작거나, $d$이고 $\mu$의 값이 $e$보다 작다. 둘 다 $Z_{d, e}$의 줄이므로 $\Phi(x, z)$의 값은 이미 정해진 값으로 정확히 하나 정해진다. 모든 $Z_{d, 0}$의 합집합이 $Z$이므로 같은 방법으로 합친다.

(ii) $c \notin B$인, $\square$도 ${\blacktriangleright}$도 아닌 정수 $c$를 정한다. 줄 $z = (z_1, \dots, z_q)$를 단어 $[z] = z_1 c z_2 c \cdots z_q c$로 적는다. 길이는 $|z| + q$이다. 이 증명에서는 알파벳 $B$ 대신 $B \cup \{c\}$를 쓴다. $U_x$를 $(x, z^1), \dots, (x, z^l) \in Z'$인 단어 $[z^1] \cdots [z^l]$($l \ge 0$) 전체의 집합이라 하자. 되풀이의 단어는 $q + 2$개로, 더미 $u$, 지금의 줄 $z$, 돌려받은 답 $v$이다. $D^\circ$를 다음 두 종류의 $(x, (u, z, v))$ 전체의 집합이라 하자.
- $u \in U_x$, $(x, z) \in Z$, $v = \varepsilon$
- $u \in U_x$, $z = (\varepsilon, \dots, \varepsilon)$, $v \in \{0, 1\}$

$R^\circ$는 $v \ne \varepsilon$이고 $u = \varepsilon$인 것 전체이다. $D^\circ - R^\circ$에서 $G$를 다음과 같이 정한다.
- $v = \varepsilon$이고 $\kappa(x, z) \ne \varepsilon$이면 $(u, (\varepsilon, \dots, \varepsilon), \kappa(x, z))$.
- $v = \varepsilon$이고 $\kappa(x, z) = \varepsilon$이면 $(u [z], \operatorname{ch}(x, z), \varepsilon)$.
- $v \in \{0, 1\}$이면 $u = u' [z']$, $(x, z') \in Z'$으로 쓰고 $(u', \operatorname{nx}_v(x, z'), \varepsilon)$.

$c$는 줄의 단어에 나오지 않으므로 셋째에서 $u'$과 $z'$은 하나로 정해진다. $G$의 값은 $D^\circ$의 원소이다. $R^\circ$와 $G$는 공간 $\sigma(x) + |u| + |z| + |v|$로 판정되고 실행된다. $R^\circ$와 세 경우를 가르는 것은 (2)의 (ii)와 $\kappa$로 하고 (1)의 (iv)로 갈라진다. $u$에 $[z]$를 붙이는 것은 (2)의 (i)이다. $u$에서 $u'$과 $z'$을 얻을 때는 $i = q, \dots, 1$의 순서로 $u$의 마지막 글자 $c$를 지우고, 마지막 글자가 $c$나 ${\blacktriangleright}$가 될 때까지 글자를 지우며 임시 테이프에 붙이고, 임시 테이프를 $z_i$로 뒤집어 옮긴다. 이 걸음 수는 $|u|$의 일차식 이하이다. $\kappa$, $\operatorname{ch}$, $\operatorname{nx}_v$는 (1)의 (ii)로 곁의 단어를 두고 쓴다. $(x, z')$도 $Z'$의 원소이므로 $\operatorname{nx}_v(x, z')$에 드는 공간도 $\sigma(x)$이다.

다음을 보인다.

(•) $(x, z) \in Z$이고 $u \in U_x$이면, $(u, z, \varepsilon)$에서 시작한 $G$의 되풀이는 유한 번 만에 $(u, (\varepsilon, \dots, \varepsilon), \Phi(x, z))$에 이른다. 그 전에는 $R^\circ$의 원소가 나오지 않고, 이때까지 나오는 첫째 단어의 길이는 모두 $|u| + \delta(x, z)(\lambda(x) + q)$ 이하이다.

(i)과 같은 순서로, $\delta(x, z)$에 대한 귀납법 안에서 $\mu(x, z)$에 대한 귀납법을 쓴다. 곧 $\delta$의 값이 더 작은 줄과, $\delta$의 값이 같고 $\mu$의 값이 더 작은 줄에서는 모든 $u$에 대하여 (•)가 성립한다고 하자. $\kappa(x, z) \ne \varepsilon$이면 한 번 만에 이르고, $v = \varepsilon$인 $(u, z, \varepsilon)$은 $R^\circ$의 원소가 아니다. $\kappa(x, z) = \varepsilon$이라 하고 $z^\ast = \operatorname{ch}(x, z)$, $v = \Phi(x, z^\ast)$로 두자. 한 번 만에 $(u[z], z^\ast, \varepsilon)$이 되고 $u[z] \in U_x$이다. $\delta(x, z^\ast) \le \delta(x, z) - 1$이므로 귀납 가정에 의해 $(u[z], (\varepsilon, \dots, \varepsilon), v)$에 이르고, 이때까지 첫째 단어의 길이는
$$
\begin{aligned}
&|u| + (|z| + q) \\
&\quad + (\delta(x, z) - 1)(\lambda(x) + q) \\
&\le |u| + \delta(x, z)(\lambda(x) + q)
\end{aligned}
$$
이하이다. $q \ge 1$이라 $u[z] \ne \varepsilon$이므로 이것은 $R^\circ$의 원소가 아니고, 다음은 $(u, \operatorname{nx}_v(x, z), \varepsilon)$이다. $\delta$의 값은 $\delta(x, z)$ 이하이고 $\mu$의 값은 $\mu(x, z)$보다 작으므로 귀납 가정에 의해 $(u, (\varepsilon, \dots, \varepsilon), \Phi(x, \operatorname{nx}_v(x, z)))$에 이르고, 끝의 값은 $\Phi(x, z)$이다. 첫째 단어의 길이의 상한도 귀납 가정에서 나온다. (•)가 증명되었다.

(•)를 $u = \varepsilon$에 쓰면 $(\varepsilon, z, \varepsilon)$에서 시작한 되풀이는 $(\varepsilon, (\varepsilon, \dots, \varepsilon), \Phi(x, z))$에서 처음으로 $R^\circ$에 들어 끝난다. 도중에 $|u| + |z| + |v| \le \delta(x, z)(\lambda(x) + q) + \lambda(x) + 1$이고, $\lambda(x) + q \le q(\lambda(x) + 1)$이므로 (5)의 (i)에 의해 이 되풀이는 공간 $(\delta(x, z) + 1)(\lambda(x) + 1) + \sigma(x)$로 실행된다. $z$에서 $(\varepsilon, z, \varepsilon)$을 얻고 되풀이의 결과에서 마지막 단어를 얻는 것은 (2)의 (i)과 (1)의 (v)이다.

(iii) $\lambda(x) = K s(|x|) + K$로 두자. $Z$ 위에서 $s(|x|) + |z| \le \sigma(x) = (K + 1) s(|x|) + K$이므로 (1)의 (i)에 의해 넷은 공간 $\sigma(x)$로 할 수 있다. $\lambda(x) + 1 \le (K + 1)(s(|x|) + 1)$이고 $\sigma(x) \le (K + 1)(s(|x|) + 1)$이므로 (ii)의 공간은 $2(K + 1)(r(|x|) + 1)(s(|x|) + 1) \le 2(K + 1) s'(|x|)$ 이하이다. 다항 공간 걸음에서는 $\lambda(x) = P(|x|)$, $\sigma(x) = P_1(|x| + P(|x|))$로 두면 (ii)의 공간이 $|x|$의 다항 상한 이하이다.

**(7)** (i) $r$에 대한 귀납법을 쓴다. $r = 0$이면 단어는 $\varepsilon$ 하나이고 $b^0 = 1$, $\operatorname{tick}(\varepsilon) = \varepsilon$이다. $r$에서 성립한다고 하고, 길이가 $r$일 때의 열을 $y_0, y_1, \dots$, 길이가 $r + 1$일 때의 열을 $y'_0, y'_1, \dots$이라 하자. $0 \le j < b^{r+1}$인 $j$를 [[division-theorem|나눗셈 정리]]로 $j = bt + i$, $0 \le i < b$로 쓰면 $0 \le t < b^r$이고, $y'_j = y_t a_i$임을 $j$에 대한 귀납법으로 보인다. $y'_0 = a_0^{r+1} = y_0 a_0$이다. $j + 1 < b^{r+1}$이라 하자. $i < b - 1$이면 $\operatorname{tick}(y_t a_i) = y_t a_{i+1}$이고 $j + 1 = bt + (i + 1)$이다. $i = b - 1$이면 $\operatorname{tick}(y_t a_{b-1}) = \operatorname{tick}(y_t) a_0 = y_{t+1} a_0$이고 $j + 1 = b(t + 1)$이다. $y_0, \dots, y_{b^r - 1}$에 길이가 $r$인 단어가 한 번씩 모두 나오므로 $y_t a_i$에는 길이가 $r + 1$인 단어가 한 번씩 모두 나온다. 마지막은 $y_{b^r - 1} a_{b-1} = a_{b-1}^{r+1}$이고, 그다음은 $\operatorname{tick}(a_{b-1}^r) a_0 = a_0^{r+1}$이다.

(ii) $w_i$를 테이프 $y$에 복사하고 임시 테이프 $t$를 둔다. $y$의 마지막 글자가 $a_{b-1}$인 동안 그것을 지우고 $t$에 $a_0$을 붙인다. $y$의 마지막 글자가 ${\blacktriangleright}$이면 그대로 두고, $a_i$($i < b - 1$)이면 지우고 $a_{i+1}$을 붙인다. $t$를 $y$로 뒤집어 옮긴다. $w_i = y' a_i a_{b-1}^e$($i < b - 1$)이면 결과는 $y' a_{i+1} a_0^e$이고 $w_i = a_{b-1}^e$이면 $a_0^e$이다. 정의에서 $e$에 대한 귀납법으로 이것이 $\operatorname{tick}(w_i)$이다. BT (4), (5), (8)로 만든 이 프로그램의 걸음 수는 $|w_i|$의 일차식 이하이다. 결과의 길이는 $|w_i|$이다.

이진 단어에서는 $\operatorname{val}(y' 0 1^e) + 1 = \operatorname{val}(y' 1 0^e)$이다. $1^e$의 값이 $2^e - 1$, $1 0^e$의 값이 $2^e$이기 때문이다. $w_i \notin \{1\}^*$이면 $w_i = y' 0 1^e$ 꼴이므로 $a_0 = 0$, $a_1 = 1$인 $\operatorname{tick}$는 값을 $1$ 늘린다. $\operatorname{bin}(j)$에서 $\operatorname{bin}(j + 1)$을 얻을 때는 같은 일을 하되, ${\blacktriangleright}$를 만나면 $1$을 붙인다. $1^e$은 $1 0^e$이 되고, 어느 경우에나 결과는 $1$로 시작한다($y' 0 1^e$이 $1$로 시작하면 $y' \ne \varepsilon$이고 $y'$이 $1$로 시작한다). $1$을 빼는 것은 $a_0 = 1$, $a_1 = 0$으로 둔 $\operatorname{tick}$이다. $\operatorname{val}(w_i) \ge 1$이면 $w_i = y' 1 0^e$이고 $\operatorname{tick}(w_i) = y' 0 1^e$이며 값은 $1$ 작다.

(iii) 개수를 보자. 단어를 $(w, y, g, v)$로 두는 되풀이를 한다. (2)의 (i)로 $a_0^{|u|}$을 얻어 $y$로 하고 $g = \varepsilon = \operatorname{bin}(0)$, $v = \varepsilon$에서 시작한다. (5)의 $D$로는 $y \in \Sigma^*$, $(x, w, y) \in D^\Sigma$, $g \in \{\operatorname{bin}(j) : j \ge 0\}$, $v \in \{\varepsilon, 1\}$인 것 전체를 쓴다. $\operatorname{tick}$가 길이를 바꾸지 않으므로 한 번 한 결과도 여기에 속한다. $v = 1$이면 끝난다. 한 번에 다음을 한다. $R(x, w, y)$이면 $g$를 (ii)로 $1$ 늘린다. 이어서 $y \in \{a_{b-1}\}^*$이면 $v$를 $1$로 하고, 아니면 $y$를 $\operatorname{tick}(y)$로 한다. (i)에 의해 $b^{|u|}$번 만에 끝나고, 길이가 $|u|$인 단어를 한 번씩 보았으므로 끝날 때 $g = \operatorname{bin}(c)$이다. $b \le 2^b$이고 $g$가 나타내는 수는 $b^{|u|} \le 2^{b|u|}$ 이하이므로, $\ell$의 정의에 의해 $|g| \le b|u| + 1$이다. 한 번 하는 일과 끝났는지 보는 일은 공간 $S^\Sigma(x, w, y) + |g| + |v|$로 할 수 있고, 도중에 $|y| = |u|$이므로 이것은 $S^\Sigma(x, w, u)$의 상수배에 상수를 더한 것 이하이다. (5)의 (i)을 쓴다. 있는지 보는 것은 $\operatorname{bin}(c) \ne \varepsilon$인지 보는 것이고, "모든"은 $D - R$에 대하여 있는지를 보고 뒤집은 것이다. 처음 것을 얻을 때는 $g$를 빼고, $R(x, w, y)$이면 $v = 1$로 끝내고, 아니고 $y \in \{a_{b-1}\}^*$이면 $v = 0$으로 끝내고, 아니면 $y$를 $\operatorname{tick}(y)$로 한다. 끝난 뒤 $v = 1$이면 $1y$, $v = 0$이면 $0$을 답한다.

(iv) $\operatorname{bin}(|x|)$를 테이프 $o$에 얻는다. 테이프 $1$의 머리는 칸 $|x|$에 있다. "테이프 $1$의 글자를 보아 ${\blacktriangleright}$가 아니면 왼쪽으로 한 칸 옮기고 $o$의 $\operatorname{bin}(j)$를 $\operatorname{bin}(j + 1)$로 바꾼다"를 ${\blacktriangleright}$를 읽을 때까지 되풀이하고, 테이프 $1$의 머리를 오른쪽으로 $\square$를 읽을 때까지 옮기고 왼쪽으로 한 칸 옮긴다. BT (1)로 잇는다. 글자를 보는 기계의 처음 상태는 멈춤 상태가 아니고, $1$을 더하는 프로그램은 테이프 $1$이 아닌 테이프로 옮겨 쓴다(BT (7)의 (i)). 단어의 길이는 늘 $\ell(|x|)$ 이하이므로 (ㄱ)과 (ㄴ)에 의해 칸은 $\ell(|x|)$의 일차식 이하이다. SC (1)의 (i)에 의해 $|\operatorname{bin}(|x|)| = \ell(|x|)$이므로 $1^{\ell(|x|)}$은 (2)의 (i)의 $1^{|w_i|}$에 대입한 것이다. $1^{|x|}$은 (2)의 마지막 문장과 같은 기계에서 글자 대신 $1$을 쓴 것에 (3)의 (i)을 쓴다.

(v) $w_i$를 테이프 $t$에 복사하고 테이프 $1$의 머리를 칸 $0$으로 보낸다. $t$의 단어의 값이 $1$ 이상인 동안, 곧 $t$의 단어가 $\{0\}^*$에 속하지 않는 동안, 그 값을 (ii)로 $1$ 줄이고 테이프 $1$의 머리를 $\square$를 읽지 않으면 오른쪽으로 한 칸 옮긴다. 이것을 $p$번 하면 머리는 $p$와 $|x| + 1$ 가운데 작은 칸에 있다. 그 칸의 글자가 $a \in A$이면 답을 둘 테이프에 $a$를 붙이고, ${\blacktriangleright}$나 $\square$이면 붙이지 않는다. $t$를 비우고 테이프 $1$의 머리를 (iv)에서처럼 칸 $|x|$로 보낸다. $1 \le p \le |x|$이면 $a$는 $x$의 $p$번째 글자이고, $p = 0$이면 ${\blacktriangleright}$, $p > |x|$이면 $\square$를 읽는다. 이것도 BT (1)로 잇는다. 테이프 $1$ 말고는 $w_i$와 그 길이의 단어만 다루므로 칸은 $|w|$의 일차식 이하이다.

**(8)** (i) (4)의 (iii)에 의해 단어 $v$에 대한 관계 $v \in L$은 다항 공간 걸음으로 판정되고, (4)의 (i)과 (1)의 (v)로 $v = f(x, w)$를 대입한다. $f \in \mathsf{FP}$이면 (3)의 (iv)와 (4)의 (iii)을 쓴다.

(ii) [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (2)의 (iv)와 (3)의 (iv)에 의해 $x$에서 $u = 1^{p(|x|)}$은 다항 공간 걸음으로 얻어진다. $R$의 공간이 $P(|x| + |w| + |y|)$이면 $\Sigma = \{0, 1\}$인 (7)의 (iii)의 공간은 $P(|x| + |w| + |u|) + |w| + |u|$이다. $u$를 대입한다.

(iii) $L \in \mathsf{NP}$, $L \subseteq A^*$라 하자. [[class-np|증명서와 NP]]의 (2)의 (i)에 의해 $R \in \mathsf{P}$와 $p(n) = Cn^d + C$가 있어 $x \in L$인 것은 정확히 $|y| = p(|x|)$이고 $R(x, y)$인 $y \in \{0, 1\}^*$가 있을 때이다. $B = \{0, 1\}$, $m = 0$으로 두면 (3)의 (iv)에 의해 $R$은 다항 공간 걸음으로 판정되고, (ii)와 (4)의 (iii)에 의해 $L \in \mathsf{PSPACE}$이다. $L \in \mathsf{coNP}$이면 $A^* - L \in \mathsf{NP} \subseteq \mathsf{PSPACE}$인 $A$가 있고, 이 언어는 어떤 $\operatorname{DSPACE}(n^d)$에 속하므로 SC (3)의 (iv)에 의해 $L \in \operatorname{DSPACE}(n^d) \subseteq \mathsf{PSPACE}$이다.
:::

## 예시와 반례

:::example[증명서를 모두 확인하는 데 드는 칸]
$p(|x|) = 3$이고 $\Sigma = \{0, 1\}$, $a_0 = 0$, $a_1 = 1$이라 합시다. 계수기는 $000, 001, 010, 011, 100, 101, 110, 111$을 차례로 거칩니다. $011$에서 다음으로 갈 때는 끝의 $1$ 두 개를 지우며 임시 테이프에 $0$을 두 개 적고, 남은 $0$을 $1$로 바꾸고, $00$을 다시 붙여 $100$을 얻습니다. 확인을 여덟 번 하지만 $R(x, y)$를 판정하는 데 쓴 칸은 매번 비워서 다시 쓰고, 계수기는 세 글자를 넘지 않습니다.
:::

:::example[재귀의 더미를 따라가기]
길이가 $2$인 단어 $g \in \{0, 1\}^*$마다 참거짓이 정해져 있고, "어떤 $a$에 대하여, 모든 $b$에서 $g = ab$가 참이다"를 재귀로 판정한다고 합시다. $01$ 하나만 거짓이라 합시다. 줄은 지금까지 정한 단어와 어디까지 보았는지를 적은 단계입니다. 처음 줄은 $(\varepsilon, 0)$이고 $a = 0$인 경우를 먼저 부릅니다. 더미에 $(\varepsilon, 0)$이 쌓이고 지금 줄은 $(0, 0)$이 됩니다. 여기서 $00$을 부르면 더미에는 줄이 둘 있고, 답 $1$을 받습니다. 이어서 $01$을 부르면 답이 $0$이므로 $(0, \cdot)$의 답은 $0$입니다. 처음 줄로 돌아와 $a = 1$을 부르고, $10$과 $11$이 모두 참이므로 답은 $1$입니다. 더미에 쌓인 줄은 한 번도 둘을 넘지 않았습니다. $\delta$는 $2$에서 지금까지 정한 단어의 길이를 뺀 것이고, $\mu$는 아직 부르지 않은 경우의 수입니다.
:::

:::counterexample[다항 시간 함수라고 해서 정해진 공간 안에 들지는 않는다]
$w \in \{0, 1\}^*$에서 $1^{|w|^2}$을 값으로 하는 함수는 $\mathsf{FP}$의 원소입니다. 그러나 이 함수는 공간 $|w|$로 얻어지지 않습니다. 얻어진다면 (1)의 (i)에 의해 어떤 $C$에 대하여 값의 길이 $|w|^2$이 $C|w| + C$ 이하여야 하는데, $|w| = C + 2$이면 $(C + 2)^2 > C(C + 2) + C$입니다. 그래서 (3)의 (iv)는 "함수마다 어떤 다항 상한이 있다"고 말합니다. $s(n) = n$을 먼저 정하고 모든 다항 시간 함수가 $s$-공간 걸음이라고 말하면 거짓입니다.
:::

:::counterexample[단어가 자라면 되풀이도 칸을 더 쓴다]
$g(w) = w1$을 $w$의 길이가 $2^{|x|}$이 될 때까지 되풀이한다고 합시다. 한 번 하는 데 드는 공간은 $|w|$이지만 마지막 단어의 길이가 $2^{|x|}$이므로 $S^{\max}$도 그만큼 큽니다. 되풀이하는 횟수는 상관이 없어도 도중에 나오는 단어의 길이는 상관이 있습니다. (5)의 (ii)에 $|z_j|$의 상한이 가정으로 붙어 있는 까닭입니다. 그 상한은 실제로 나오는 $z_j$에서만 성립하면 됩니다.
:::

## 확인 질문

:::check[부품이 끝날 때 빌린 테이프를 비우지 않으면 어디가 틀어질까요?]
다음에 같은 부품을 돌릴 때 빌리는 테이프가 비어 있다는 가정이 깨집니다. 앞에서 남은 글자 위에서 계산하면 답이 틀릴 수 있고, 지우지 않고 뒤에 이어 적으면 되풀이할 때마다 칸이 늘어 (5)의 (i)이 성립하지 않습니다.
:::

:::check[깊이가 r 인 재귀에서 부르는 횟수가 아주 많아도 칸의 상한에 그 횟수가 나오지 않는 까닭은 무엇인가요?]
더미에는 아직 끝나지 않은 줄만 있기 때문입니다. 부른 일이 답을 돌려주면 더미의 높이는 부르기 전으로 돌아옵니다. 줄 하나가 작은 문제를 여러 번 불러도 그것들은 차례로 같은 자리를 쓰므로, 한순간의 높이는 $\delta$의 값 이하입니다.
:::
